package protocol

import (
	"bytes"
	"context"
	"encoding/base64"
	"fmt"
	"image"
	"image/color"
	"image/jpeg"
	"image/png"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func makeTestPNG(t *testing.T, width, height int, alpha uint8) []byte {
	t.Helper()
	img := image.NewNRGBA(image.Rect(0, 0, width, height))
	for y := 0; y < height; y++ {
		for x := 0; x < width; x++ {
			img.SetNRGBA(x, y, color.NRGBA{
				R: uint8((x * 255) / max(1, width)),
				G: uint8((y * 255) / max(1, height)),
				B: 180,
				A: alpha,
			})
		}
	}
	var buf bytes.Buffer
	if err := png.Encode(&buf, img); err != nil {
		t.Fatalf("encode png: %v", err)
	}
	return buf.Bytes()
}

func TestInlineOpenAIMessageImagesDownscalesTenAndPreservesOriginal(t *testing.T) {
	largePNG := makeTestPNG(t, 1200, 900, 128)
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasPrefix(r.URL.Path, "/fail") {
			http.Error(w, "boom", http.StatusBadGateway)
			return
		}
		w.Header().Set("Content-Type", "image/png")
		_, _ = w.Write(largePNG)
	}))
	defer server.Close()

	prevDo := openAIImageDoRequest
	openAIImageDoRequest = server.Client().Do
	defer func() { openAIImageDoRequest = prevDo }()

	parts := make([]any, 0, 13)
	parts = append(parts, map[string]any{"type": "text", "text": "analyze 10 reference images"})
	originalURLs := make([]string, 0, 10)
	for i := 0; i < 10; i++ {
		u := fmt.Sprintf("%s/img-%d.png", server.URL, i)
		originalURLs = append(originalURLs, u)
		parts = append(parts, map[string]any{
			"type":      "image_url",
			"image_url": map[string]any{"url": u},
		})
	}
	existingDataURI := "data:image/png;base64,AAAA"
	parts = append(parts, map[string]any{
		"type":      "image_url",
		"image_url": map[string]any{"url": existingDataURI},
	})
	failURL := server.URL + "/fail.png"
	parts = append(parts, map[string]any{
		"type":      "image_url",
		"image_url": map[string]any{"url": failURL},
	})

	body := map[string]any{
		"model": "gpt-5",
		"messages": []any{
			map[string]any{
				"role":    "user",
				"content": parts,
			},
		},
	}

	out := InlineOpenAIMessageImages(context.Background(), body)
	outMsgs := out["messages"].([]any)
	outParts := outMsgs[0].(map[string]any)["content"].([]any)

	// Verify all 10 fetched images are inlined as compact <=768px JPEGs.
	for i := 0; i < 10; i++ {
		part := outParts[i+1].(map[string]any)
		imgObj := part["image_url"].(map[string]any)
		gotURL := imgObj["url"].(string)
		if !strings.HasPrefix(gotURL, "data:image/jpeg;base64,") {
			t.Fatalf("image %d was not inlined as jpeg data URI: %s", i, gotURL[:min(40, len(gotURL))])
		}
		raw, err := base64.StdEncoding.DecodeString(strings.TrimPrefix(gotURL, "data:image/jpeg;base64,"))
		if err != nil {
			t.Fatalf("decode base64 for image %d: %v", i, err)
		}
		decoded, err := jpeg.Decode(bytes.NewReader(raw))
		if err != nil {
			t.Fatalf("decode jpeg for image %d: %v", i, err)
		}
		bounds := decoded.Bounds()
		if bounds.Dx() > openAIInlineImageMaxEdge || bounds.Dy() > openAIInlineImageMaxEdge {
			t.Fatalf("image %d exceeded max edge %d: got %dx%d", i, openAIInlineImageMaxEdge, bounds.Dx(), bounds.Dy())
		}
		if bounds.Dx() != 768 || bounds.Dy() != 576 {
			t.Fatalf("image %d unexpected downscaled dimensions: got %dx%d, want 768x576", i, bounds.Dx(), bounds.Dy())
		}
	}

	// Verify pre-existing data URI stays untouched.
	if got := outParts[11].(map[string]any)["image_url"].(map[string]any)["url"].(string); got != existingDataURI {
		t.Fatalf("existing data URI mutated: %s", got)
	}
	// Verify failed fetch falls back gracefully to original URL.
	if got := outParts[12].(map[string]any)["image_url"].(map[string]any)["url"].(string); got != failURL {
		t.Fatalf("failed image URL did not fall back: %s", got)
	}
	// Verify original request body was NOT mutated (so call logs keep clean URLs).
	origParts := body["messages"].([]any)[0].(map[string]any)["content"].([]any)
	for i, wantURL := range originalURLs {
		got := origParts[i+1].(map[string]any)["image_url"].(map[string]any)["url"].(string)
		if got != wantURL {
			t.Fatalf("original body mutated at index %d: got %s, want %s", i, got, wantURL)
		}
	}
}

func TestInlineOpenAIMessageImagesBlocksPrivateAndLoopbackURLsByDefault(t *testing.T) {
	hit := false
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		hit = true
		w.Header().Set("Content-Type", "image/png")
		_, _ = w.Write(makeTestPNG(t, 64, 64, 255))
	}))
	defer server.Close()

	body := map[string]any{
		"model": "gpt-5",
		"messages": []any{
			map[string]any{
				"role": "user",
				"content": []any{
					map[string]any{"type": "image_url", "image_url": map[string]any{"url": server.URL + "/internal.png"}},
					map[string]any{"type": "image_url", "image_url": map[string]any{"url": "http://169.254.169.254/latest/meta-data/"}},
				},
			},
		},
	}
	out := InlineOpenAIMessageImages(context.Background(), body)
	if hit {
		t.Fatal("default image inliner must not connect to loopback/private addresses")
	}
	parts := out["messages"].([]any)[0].(map[string]any)["content"].([]any)
	if got := parts[0].(map[string]any)["image_url"].(map[string]any)["url"].(string); got != server.URL+"/internal.png" {
		t.Fatalf("expected loopback URL to remain untouched, got %s", got)
	}
}
