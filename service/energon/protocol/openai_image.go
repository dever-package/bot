package protocol

import (
	"bytes"
	"context"
	"encoding/base64"
	"image"
	"image/color"
	_ "image/gif"
	"image/jpeg"
	_ "image/png"
	"io"
	"net/http"
	"net/url"
	"strings"
	"sync"
	"time"

	"github.com/dever-package/bot/service/agent/netguard"
)

const (
	openAIInlineImageMaxEdge      = 768
	openAIInlineImageJPEGQuality  = 80
	openAIInlineImageMaxBytes     = 20 << 20
	openAIInlineImageRawFallback  = 512 << 10
	openAIInlineImageConcurrency  = 4
	openAIInlineImageFetchTimeout = 12 * time.Second
)

var (
	openAIImageHTTPClient = netguard.NewClient(openAIInlineImageFetchTimeout)
	openAIImageDoRequest  = defaultOpenAIImageDoRequest
)

func defaultOpenAIImageDoRequest(req *http.Request) (*http.Response, error) {
	if err := netguard.ValidateURL(req.Context(), req.URL); err != nil {
		return nil, err
	}
	return openAIImageHTTPClient.Do(req)
}

// InlineOpenAIMessageImages clones body only when OpenAI chat messages contain
// remote http(s) image_url entries, downloading and downscaling each image to a
// compact JPEG data URI so upstream vision endpoints do not time out fetching
// multiple large remote files. Any image that cannot be fetched or decoded
// gracefully falls back to its original URL.
func InlineOpenAIMessageImages(ctx context.Context, body map[string]any) map[string]any {
	if len(body) == 0 {
		return body
	}
	rawMessages, ok := body["messages"]
	if !ok || rawMessages == nil {
		return body
	}
	messages := normalizeAnyList(rawMessages)
	if len(messages) == 0 {
		return body
	}
	urls := collectOpenAIMessageRemoteImageURLs(messages)
	if len(urls) == 0 {
		return body
	}

	resolved := resolveOpenAIInlineImages(ctx, urls)
	if len(resolved) == 0 {
		return body
	}

	clonedBody := make(map[string]any, len(body))
	for k, v := range body {
		clonedBody[k] = v
	}
	clonedMessages := make([]any, len(messages))
	for i, item := range messages {
		clonedMessages[i] = replaceOpenAIMessageImageURLs(item, resolved)
	}
	clonedBody["messages"] = clonedMessages
	return clonedBody
}

func collectOpenAIMessageRemoteImageURLs(messages []any) []string {
	seen := make(map[string]struct{})
	urls := make([]string, 0)
	for _, item := range messages {
		msg, ok := item.(map[string]any)
		if !ok {
			continue
		}
		parts := normalizeAnyList(msg["content"])
		for _, rawPart := range parts {
			part, ok := rawPart.(map[string]any)
			if !ok || !strings.EqualFold(strings.TrimSpace(asText(part["type"])), "image_url") {
				continue
			}
			imageURL := openAIImagePartURL(part["image_url"])
			if !isRemoteHTTPImageURL(imageURL) {
				continue
			}
			if _, exists := seen[imageURL]; exists {
				continue
			}
			seen[imageURL] = struct{}{}
			urls = append(urls, imageURL)
		}
	}
	return urls
}

func openAIImagePartURL(value any) string {
	switch current := value.(type) {
	case string:
		return strings.TrimSpace(current)
	case map[string]any:
		return strings.TrimSpace(asText(current["url"]))
	default:
		return ""
	}
}

func isRemoteHTTPImageURL(raw string) bool {
	lower := strings.ToLower(strings.TrimSpace(raw))
	return strings.HasPrefix(lower, "http://") || strings.HasPrefix(lower, "https://")
}

func replaceOpenAIMessageImageURLs(item any, resolved map[string]string) any {
	msg, ok := item.(map[string]any)
	if !ok {
		return item
	}
	parts := normalizeAnyList(msg["content"])
	if len(parts) == 0 {
		return item
	}
	changed := false
	nextParts := make([]any, len(parts))
	for i, rawPart := range parts {
		part, ok := rawPart.(map[string]any)
		if !ok || !strings.EqualFold(strings.TrimSpace(asText(part["type"])), "image_url") {
			nextParts[i] = rawPart
			continue
		}
		origURL := openAIImagePartURL(part["image_url"])
		inlined, exists := resolved[origURL]
		if !exists || inlined == "" || inlined == origURL {
			nextParts[i] = rawPart
			continue
		}
		changed = true
		nextPart := make(map[string]any, len(part))
		for k, v := range part {
			nextPart[k] = v
		}
		if imgMap, ok := part["image_url"].(map[string]any); ok {
			nextImg := make(map[string]any, len(imgMap))
			for k, v := range imgMap {
				nextImg[k] = v
			}
			nextImg["url"] = inlined
			nextPart["image_url"] = nextImg
		} else {
			nextPart["image_url"] = map[string]any{"url": inlined}
		}
		nextParts[i] = nextPart
	}
	if !changed {
		return item
	}
	nextMsg := make(map[string]any, len(msg))
	for k, v := range msg {
		nextMsg[k] = v
	}
	nextMsg["content"] = nextParts
	return nextMsg
}

func resolveOpenAIInlineImages(ctx context.Context, urls []string) map[string]string {
	resolved := make(map[string]string, len(urls))
	var mu sync.Mutex
	sem := make(chan struct{}, openAIInlineImageConcurrency)
	var wg sync.WaitGroup
	for _, rawURL := range urls {
		if ctx.Err() != nil {
			break
		}
		wg.Add(1)
		sem <- struct{}{}
		go func(targetURL string) {
			defer wg.Done()
			defer func() { <-sem }()
			if dataURI, ok := fetchAndEncodeOpenAIImage(ctx, targetURL); ok {
				mu.Lock()
				resolved[targetURL] = dataURI
				mu.Unlock()
			}
		}(rawURL)
	}
	wg.Wait()
	return resolved
}

func fetchAndEncodeOpenAIImage(ctx context.Context, targetURL string) (string, bool) {
	parsedURL, err := url.Parse(strings.TrimSpace(targetURL))
	if err != nil || (parsedURL.Scheme != "http" && parsedURL.Scheme != "https") {
		return "", false
	}
	fetchCtx, cancel := context.WithTimeout(ctx, openAIInlineImageFetchTimeout)
	defer cancel()

	req, err := http.NewRequestWithContext(fetchCtx, http.MethodGet, parsedURL.String(), nil)
	if err != nil {
		return "", false
	}
	resp, err := openAIImageDoRequest(req)
	if err != nil {
		return "", false
	}
	defer resp.Body.Close()
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return "", false
	}

	raw, err := io.ReadAll(io.LimitReader(resp.Body, openAIInlineImageMaxBytes+1))
	if err != nil || len(raw) == 0 || len(raw) > openAIInlineImageMaxBytes {
		return "", false
	}

	img, _, err := image.Decode(bytes.NewReader(raw))
	if err != nil {
		contentType := strings.ToLower(strings.TrimSpace(strings.Split(resp.Header.Get("Content-Type"), ";")[0]))
		if strings.HasPrefix(contentType, "image/") && len(raw) <= openAIInlineImageRawFallback {
			return "data:" + contentType + ";base64," + base64.StdEncoding.EncodeToString(raw), true
		}
		return "", false
	}

	resized := resizeImageMaxEdge(img, openAIInlineImageMaxEdge)
	var buf bytes.Buffer
	if err := jpeg.Encode(&buf, resized, &jpeg.Options{Quality: openAIInlineImageJPEGQuality}); err != nil {
		return "", false
	}
	return "data:image/jpeg;base64," + base64.StdEncoding.EncodeToString(buf.Bytes()), true
}

func resizeImageMaxEdge(src image.Image, maxEdge int) image.Image {
	bounds := src.Bounds()
	srcW := bounds.Dx()
	srcH := bounds.Dy()
	if srcW <= 0 || srcH <= 0 {
		return src
	}

	dstW, dstH := srcW, srcH
	if maxEdge > 0 && (srcW > maxEdge || srcH > maxEdge) {
		if srcW >= srcH {
			dstW = maxEdge
			dstH = max(1, (srcH*maxEdge+srcW/2)/srcW)
		} else {
			dstH = maxEdge
			dstW = max(1, (srcW*maxEdge+srcH/2)/srcH)
		}
	}

	dst := image.NewRGBA(image.Rect(0, 0, dstW, dstH))
	for y := 0; y < dstH; y++ {
		sy := (float64(y)+0.5)*float64(srcH)/float64(dstH) - 0.5
		y0 := int(sy)
		if sy < 0 {
			y0 = 0
		}
		y1 := y0 + 1
		if y0 >= srcH-1 {
			y0 = srcH - 1
			y1 = srcH - 1
		}
		fy := sy - float64(y0)
		if fy < 0 {
			fy = 0
		} else if fy > 1 {
			fy = 1
		}

		for x := 0; x < dstW; x++ {
			sx := (float64(x)+0.5)*float64(srcW)/float64(dstW) - 0.5
			x0 := int(sx)
			if sx < 0 {
				x0 = 0
			}
			x1 := x0 + 1
			if x0 >= srcW-1 {
				x0 = srcW - 1
				x1 = srcW - 1
			}
			fx := sx - float64(x0)
			if fx < 0 {
				fx = 0
			} else if fx > 1 {
				fx = 1
			}

			r00, g00, b00 := compositeOverWhite(src.At(bounds.Min.X+x0, bounds.Min.Y+y0))
			r10, g10, b10 := compositeOverWhite(src.At(bounds.Min.X+x1, bounds.Min.Y+y0))
			r01, g01, b01 := compositeOverWhite(src.At(bounds.Min.X+x0, bounds.Min.Y+y1))
			r11, g11, b11 := compositeOverWhite(src.At(bounds.Min.X+x1, bounds.Min.Y+y1))

			w00 := (1 - fx) * (1 - fy)
			w10 := fx * (1 - fy)
			w01 := (1 - fx) * fy
			w11 := fx * fy

			r := uint8(clampByte(r00*w00 + r10*w10 + r01*w01 + r11*w11 + 0.5))
			g := uint8(clampByte(g00*w00 + g10*w10 + g01*w01 + g11*w11 + 0.5))
			b := uint8(clampByte(b00*w00 + b10*w10 + b01*w01 + b11*w11 + 0.5))
			dst.SetRGBA(x, y, color.RGBA{R: r, G: g, B: b, A: 255})
		}
	}
	return dst
}

func compositeOverWhite(c color.Color) (float64, float64, float64) {
	r, g, b, a := c.RGBA()
	// RGBA returns alpha-premultiplied 16-bit values in [0, 65535].
	// Compositing over white: out = c + (1 - alpha) * 65535.
	invA := 65535 - a
	return float64(r+invA) / 257.0, float64(g+invA) / 257.0, float64(b+invA) / 257.0
}

func clampByte(v float64) float64 {
	if v < 0 {
		return 0
	}
	if v > 255 {
		return 255
	}
	return v
}
