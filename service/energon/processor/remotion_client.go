package processor

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"mime"
	"net/http"
	"os"
	"strings"
	"time"
)

type remotionPackaging struct {
	Template string         `json:"template"`
	Props    map[string]any `json:"props"`
}

func renderRemotionOverlay(ctx context.Context, path string, packaging remotionPackaging, width, height, fps int, duration float64) error {
	base := strings.TrimRight(strings.TrimSpace(os.Getenv("DEVER_REMOTION_URL")), "/")
	if base == "" {
		base = "http://video-worker.project-video.svc.cluster.local:8787"
	}
	if packaging.Props == nil {
		packaging.Props = map[string]any{}
	}
	body, err := json.Marshal(map[string]any{"template": packaging.Template, "props": packaging.Props, "width": width, "height": height, "fps": fps, "duration_sec": duration})
	if err != nil {
		return err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, base+"/v1/render-overlay", bytes.NewReader(body))
	if err != nil {
		return err
	}
	req.Header.Set("Content-Type", "application/json")
	client := http.Client{Timeout: 10 * time.Minute}
	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("Remotion HTTP %d", resp.StatusCode)
	}
	typ, _, err := mime.ParseMediaType(resp.Header.Get("Content-Type"))
	if err != nil || typ != "video/webm" {
		return fmt.Errorf("Remotion 未返回 video/webm")
	}
	file, err := os.Create(path)
	if err != nil {
		return err
	}
	size, copyErr := io.Copy(file, resp.Body)
	closeErr := file.Close()
	if copyErr != nil {
		return copyErr
	}
	if size == 0 {
		return fmt.Errorf("Remotion 返回空视频")
	}
	return closeErr
}
