package processor

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"
)

const defaultWhisperServiceURL = "http://whisper.ai-whisper.svc.cluster.local:8080"

type WhisperWord struct {
	Word        string  `json:"word"`
	Start       float64 `json:"start"`
	End         float64 `json:"end"`
	Probability float64 `json:"probability"`
}

type WhisperSegment struct {
	ID    int           `json:"id"`
	Start float64       `json:"start"`
	End   float64       `json:"end"`
	Text  string        `json:"text"`
	Words []WhisperWord `json:"words"`
}

type WhisperTranscript struct {
	Model    string           `json:"model"`
	Language string           `json:"language"`
	Duration float64          `json:"duration"`
	Text     string           `json:"text"`
	Segments []WhisperSegment `json:"segments"`
	Words    []WhisperWord    `json:"words"`
}

func whisperServiceBaseURL() string {
	if raw := strings.TrimSpace(os.Getenv("DEVER_WHISPER_URL")); raw != "" {
		return strings.TrimRight(raw, "/")
	}
	return defaultWhisperServiceURL
}

// TranscribeWithWhisper uploads a local audio or video file to the internal
// ai-whisper service and returns word-level millisecond timestamps.
func TranscribeWithWhisper(
	ctx context.Context,
	mediaPath string,
	language string,
	initialPrompt string,
) (WhisperTranscript, error) {
	file, err := os.Open(mediaPath)
	if err != nil {
		return WhisperTranscript{}, fmt.Errorf("打开转写媒体文件失败: %w", err)
	}
	defer file.Close()

	var body bytes.Buffer
	writer := multipart.NewWriter(&body)
	part, err := writer.CreateFormFile("file", filepath.Base(mediaPath))
	if err != nil {
		return WhisperTranscript{}, fmt.Errorf("创建转写表单失败: %w", err)
	}
	if _, err := io.Copy(part, file); err != nil {
		return WhisperTranscript{}, fmt.Errorf("读取转写媒体内容失败: %w", err)
	}
	if lang := strings.TrimSpace(language); lang != "" {
		_ = writer.WriteField("language", lang)
	} else {
		_ = writer.WriteField("language", "zh")
	}
	if prompt := strings.TrimSpace(initialPrompt); prompt != "" {
		_ = writer.WriteField("prompt", prompt)
	} else {
		_ = writer.WriteField("prompt", "以下是简体中文普通话台词。")
	}
	_ = writer.WriteField("response_format", "verbose_json")
	_ = writer.WriteField("word_timestamps", "true")
	_ = writer.WriteField("vad_filter", "false")
	if err := writer.Close(); err != nil {
		return WhisperTranscript{}, fmt.Errorf("封装备忘表单失败: %w", err)
	}

	endpoint := whisperServiceBaseURL() + "/v1/audio/transcriptions"
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, &body)
	if err != nil {
		return WhisperTranscript{}, fmt.Errorf("构造 Whisper 请求失败: %w", err)
	}
	req.Header.Set("Content-Type", writer.FormDataContentType())

	client := &http.Client{Timeout: 120 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		return WhisperTranscript{}, fmt.Errorf("调用内网 Whisper 服务失败: %w", err)
	}
	defer resp.Body.Close()

	raw, err := io.ReadAll(io.LimitReader(resp.Body, 8*1024*1024))
	if err != nil {
		return WhisperTranscript{}, fmt.Errorf("读取 Whisper 响应失败: %w", err)
	}
	if resp.StatusCode != http.StatusOK {
		return WhisperTranscript{}, fmt.Errorf("Whisper 服务返回 HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(raw)))
	}

	var result WhisperTranscript
	if err := json.Unmarshal(raw, &result); err != nil {
		return WhisperTranscript{}, fmt.Errorf("解析 Whisper 响应 JSON 失败: %w", err)
	}
	if len(result.Words) == 0 {
		for _, seg := range result.Segments {
			result.Words = append(result.Words, seg.Words...)
		}
	}
	return result, nil
}
