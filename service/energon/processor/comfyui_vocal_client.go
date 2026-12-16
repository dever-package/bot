package processor

import (
	"bytes"
	"context"
	"crypto/rand"
	"encoding/json"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"time"

	botmodel "github.com/dever-package/bot/model/energon"
)

type comfyUIVocalEndpoint struct {
	BaseURL  string
	Username string
	Password string
}

func resolveComfyUIVocalEndpoint(ctx context.Context) (comfyUIVocalEndpoint, error) {
	if envURL := strings.TrimSpace(os.Getenv("DEVER_COMFYUI_URL")); envURL != "" {
		return comfyUIVocalEndpoint{
			BaseURL:  strings.TrimRight(envURL, "/"),
			Username: strings.TrimSpace(os.Getenv("DEVER_COMFYUI_USER")),
			Password: os.Getenv("DEVER_COMFYUI_PASS"),
		}, nil
	}
	providers := botmodel.NewProviderModel().Select(ctx, map[string]any{
		"protocol": botmodel.ProtocolComfyUI,
		"status":   1,
	})
	for _, provider := range providers {
		accounts := botmodel.NewAccountModel().Select(ctx, map[string]any{
			"provider_id": provider.ID,
			"status":      1,
		})
		for _, account := range accounts {
			var cred struct {
				Username string `json:"username"`
				Password string `json:"password"`
			}
			if err := json.Unmarshal([]byte(account.Key), &cred); err != nil {
				continue
			}
			baseURL := strings.TrimSpace(account.Host)
			if baseURL == "" {
				baseURL = strings.TrimSpace(provider.Host)
			}
			baseURL = strings.TrimRight(baseURL, "/")
			if baseURL == "" || strings.TrimSpace(cred.Username) == "" || cred.Password == "" {
				continue
			}
			return comfyUIVocalEndpoint{
				BaseURL:  baseURL,
				Username: strings.TrimSpace(cred.Username),
				Password: cred.Password,
			}, nil
		}
	}
	return comfyUIVocalEndpoint{}, fmt.Errorf("未找到可用的 ComfyUI 账号配置，无法执行 HDemucs 人声分离")
}

func newComfyUUID() (string, error) {
	var b [16]byte
	if _, err := rand.Read(b[:]); err != nil {
		return "", err
	}
	b[6] = (b[6] & 0x0f) | 0x40
	b[8] = (b[8] & 0x3f) | 0x80
	return fmt.Sprintf("%08x-%04x-%04x-%04x-%012x", b[0:4], b[4:6], b[6:8], b[8:10], b[10:16]), nil
}

// SeparateVocalsWithComfyUI submits the audio track of mediaPath to ComfyUI's
// DeverVocalSeparate (HDemucs) node and saves the separated mono vocal WAV to outWAV.
func SeparateVocalsWithComfyUI(ctx context.Context, mediaPath, outWAV string) error {
	endpoint, err := resolveComfyUIVocalEndpoint(ctx)
	if err != nil {
		return err
	}
	tmpDir, err := os.MkdirTemp("", "adr-hdemucs-")
	if err != nil {
		return err
	}
	defer os.RemoveAll(tmpDir)

	srcWAV := filepath.Join(tmpDir, "mix_44k.wav")
	if err := runADRFFmpeg(
		ctx, "-y", "-v", "error", "-i", mediaPath,
		"-vn", "-ar", "44100", "-ac", "2", "-c:a", "pcm_s16le", srcWAV,
	); err != nil {
		return fmt.Errorf("提取待分离音轨失败: %w", err)
	}

	client := &http.Client{Timeout: 90 * time.Second}
	uploadedPath, err := uploadComfyUIVocalInput(ctx, client, endpoint, srcWAV)
	if err != nil {
		return err
	}
	promptID, err := submitComfyUIVocalSeparate(ctx, client, endpoint, uploadedPath)
	if err != nil {
		return err
	}
	filename, subfolder, fileType, err := pollComfyUIVocalSeparate(ctx, client, endpoint, promptID)
	if err != nil {
		return err
	}
	return downloadComfyUIVocalOutput(ctx, client, endpoint, filename, subfolder, fileType, outWAV)
}

func applyComfyUIAuth(req *http.Request, ep comfyUIVocalEndpoint) {
	if ep.Username != "" {
		req.SetBasicAuth(ep.Username, ep.Password)
	}
}

func uploadComfyUIVocalInput(ctx context.Context, client *http.Client, ep comfyUIVocalEndpoint, wavPath string) (string, error) {
	file, err := os.Open(wavPath)
	if err != nil {
		return "", err
	}
	defer file.Close()

	uid, err := newComfyUUID()
	if err != nil {
		return "", err
	}
	var body bytes.Buffer
	writer := multipart.NewWriter(&body)
	part, err := writer.CreateFormFile("image", "adr_"+uid+".wav")
	if err != nil {
		return "", err
	}
	if _, err := io.Copy(part, file); err != nil {
		return "", err
	}
	_ = writer.WriteField("type", "input")
	_ = writer.WriteField("subfolder", "dever-adr")
	_ = writer.WriteField("overwrite", "true")
	if err := writer.Close(); err != nil {
		return "", err
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, ep.BaseURL+"/upload/image", &body)
	if err != nil {
		return "", err
	}
	req.Header.Set("Content-Type", writer.FormDataContentType())
	applyComfyUIAuth(req, ep)

	resp, err := client.Do(req)
	if err != nil {
		return "", fmt.Errorf("上传音频到 ComfyUI 失败: %w", err)
	}
	defer resp.Body.Close()
	raw, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if err != nil {
		return "", err
	}
	if resp.StatusCode != http.StatusOK {
		return "", fmt.Errorf("上传音频到 ComfyUI 返回 HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(raw)))
	}
	var uploaded struct {
		Name      string `json:"name"`
		Subfolder string `json:"subfolder"`
	}
	if err := json.Unmarshal(raw, &uploaded); err != nil || strings.TrimSpace(uploaded.Name) == "" {
		return "", fmt.Errorf("ComfyUI 上传响应无效: %s", strings.TrimSpace(string(raw)))
	}
	if strings.TrimSpace(uploaded.Subfolder) != "" {
		return strings.TrimRight(uploaded.Subfolder, "/") + "/" + uploaded.Name, nil
	}
	return uploaded.Name, nil
}

func submitComfyUIVocalSeparate(ctx context.Context, client *http.Client, ep comfyUIVocalEndpoint, inputAudio string) (string, error) {
	promptID, err := newComfyUUID()
	if err != nil {
		return "", err
	}
	payload := map[string]any{
		"prompt_id": promptID,
		"prompt": map[string]any{
			"1": map[string]any{
				"class_type": "LoadAudio",
				"inputs":     map[string]any{"audio": inputAudio},
			},
			"2": map[string]any{
				"class_type": "DeverVocalSeparate",
				"inputs":     map[string]any{"audio": []any{"1", 0}},
			},
			"3": map[string]any{
				"class_type": "DeverSaveAudio",
				"inputs": map[string]any{
					"audio":           []any{"2", 0},
					"filename_prefix": "ADR/vocals",
					"format":          "wav",
				},
			},
		},
	}
	rawBody, err := json.Marshal(payload)
	if err != nil {
		return "", err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, ep.BaseURL+"/prompt", bytes.NewReader(rawBody))
	if err != nil {
		return "", err
	}
	req.Header.Set("Content-Type", "application/json")
	applyComfyUIAuth(req, ep)

	resp, err := client.Do(req)
	if err != nil {
		return "", fmt.Errorf("提交 HDemucs 人声分离任务失败: %w", err)
	}
	defer resp.Body.Close()
	raw, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if err != nil {
		return "", err
	}
	if resp.StatusCode != http.StatusOK {
		return "", fmt.Errorf("提交 HDemucs 人声分离返回 HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(raw)))
	}
	var res struct {
		PromptID string `json:"prompt_id"`
	}
	if err := json.Unmarshal(raw, &res); err != nil || strings.TrimSpace(res.PromptID) == "" {
		return "", fmt.Errorf("HDemucs 任务未返回 prompt_id: %s", strings.TrimSpace(string(raw)))
	}
	return res.PromptID, nil
}

func pollComfyUIVocalSeparate(ctx context.Context, client *http.Client, ep comfyUIVocalEndpoint, promptID string) (string, string, string, error) {
	deadline := time.Now().Add(180 * time.Second)
	for {
		if time.Now().After(deadline) {
			return "", "", "", fmt.Errorf("HDemucs 人声分离超时 (prompt_id=%s)", promptID)
		}
		req, err := http.NewRequestWithContext(ctx, http.MethodGet, ep.BaseURL+"/history/"+url.PathEscape(promptID), nil)
		if err != nil {
			return "", "", "", err
		}
		applyComfyUIAuth(req, ep)
		resp, err := client.Do(req)
		if err != nil {
			return "", "", "", fmt.Errorf("轮询 HDemucs 状态失败: %w", err)
		}
		raw, readErr := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
		resp.Body.Close()
		if readErr != nil {
			return "", "", "", readErr
		}
		if resp.StatusCode != http.StatusOK {
			return "", "", "", fmt.Errorf("轮询 HDemucs 返回 HTTP %d", resp.StatusCode)
		}
		var history map[string]struct {
			Status struct {
				StatusStr string `json:"status_str"`
				Completed bool   `json:"completed"`
				Messages  [][]any `json:"messages"`
			} `json:"status"`
			Outputs map[string]struct {
				Audio []struct {
					Filename  string `json:"filename"`
					Subfolder string `json:"subfolder"`
					Type      string `json:"type"`
				} `json:"audio"`
			} `json:"outputs"`
		}
		if err := json.Unmarshal(raw, &history); err != nil {
			return "", "", "", fmt.Errorf("解析 HDemucs 历史响应失败: %w", err)
		}
		if entry, ok := history[promptID]; ok {
			if entry.Status.StatusStr == "error" {
				return "", "", "", fmt.Errorf("HDemucs 人声分离执行失败 (prompt_id=%s)", promptID)
			}
			for _, msg := range entry.Status.Messages {
				if len(msg) >= 2 {
					if ev, _ := msg[0].(string); ev == "execution_error" || ev == "execution_interrupted" {
						return "", "", "", fmt.Errorf("HDemucs 人声分离失败: %v", msg[1])
					}
				}
			}
			if entry.Status.Completed && entry.Status.StatusStr == "success" {
				for _, out := range entry.Outputs {
					if len(out.Audio) > 0 && strings.TrimSpace(out.Audio[0].Filename) != "" {
						f := out.Audio[0]
						fileType := strings.TrimSpace(f.Type)
						if fileType == "" {
							fileType = "output"
						}
						return f.Filename, f.Subfolder, fileType, nil
					}
				}
				return "", "", "", fmt.Errorf("HDemucs 人声分离完成但未返回音频文件")
			}
		}
		select {
		case <-ctx.Done():
			return "", "", "", ctx.Err()
		case <-time.After(500 * time.Millisecond):
		}
	}
}

func downloadComfyUIVocalOutput(ctx context.Context, client *http.Client, ep comfyUIVocalEndpoint, filename, subfolder, fileType, outWAV string) error {
	query := url.Values{}
	query.Set("filename", filename)
	query.Set("subfolder", subfolder)
	query.Set("type", fileType)
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, ep.BaseURL+"/view?"+query.Encode(), nil)
	if err != nil {
		return err
	}
	applyComfyUIAuth(req, ep)
	resp, err := client.Do(req)
	if err != nil {
		return fmt.Errorf("下载 HDemucs 人声轨失败: %w", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("下载 HDemucs 人声轨返回 HTTP %d", resp.StatusCode)
	}
	if err := os.MkdirAll(filepath.Dir(outWAV), 0o755); err != nil {
		return err
	}
	dst, err := os.Create(outWAV)
	if err != nil {
		return err
	}
	defer dst.Close()
	if _, err := io.Copy(dst, resp.Body); err != nil {
		return fmt.Errorf("写入 HDemucs 人声轨失败: %w", err)
	}
	return nil
}
