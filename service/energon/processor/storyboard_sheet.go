package processor

import (
	"bytes"
	"context"
	"fmt"
	"image"
	"image/draw"
	_ "image/jpeg"
	"image/png"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	energoninput "github.com/dever-package/bot/service/energon/input"
)

type StoryboardSheet struct {
	Columns, Rows, Width, Height int
	Aspect                       string
}

func StoryboardSheetLayout(count int, aspect string) (StoryboardSheet, error) {
	w, h, _ := strings.Cut(aspect, ":")
	width, e := strconv.Atoi(w)
	height, f := strconv.Atoi(h)
	if e != nil || f != nil || width < 1 || height < 1 || width > 100 || height > 100 || count < 2 || count > 4 {
		return StoryboardSheet{}, fmt.Errorf("无效的分镜宫格规格")
	}
	s := StoryboardSheet{2, 2, width, height, aspect}
	if count == 2 {
		s.Aspect = "1:1"
		if width > height {
			s.Columns = 1
		} else {
			s.Rows = 1
		}
		if width == height {
			s.Aspect = "16:9"
		}
	}
	return s, nil
}

func (s StoryboardSheet) cell(bounds image.Rectangle, index int) (image.Rectangle, error) {
	col, row := index%s.Columns, index/s.Columns
	rect := image.Rect(bounds.Min.X+col*bounds.Dx()/s.Columns, bounds.Min.Y+row*bounds.Dy()/s.Rows, bounds.Min.X+(col+1)*bounds.Dx()/s.Columns, bounds.Min.Y+(row+1)*bounds.Dy()/s.Rows)
	insetX, insetY := (rect.Dx()+49)/50, (rect.Dy()+49)/50
	rect.Min = rect.Min.Add(image.Pt(insetX, insetY))
	rect.Max = rect.Max.Sub(image.Pt(insetX, insetY))
	unit := min(rect.Dx()/s.Width, rect.Dy()/s.Height)
	if unit < 1 {
		return rect, fmt.Errorf("分镜宫格分辨率不足")
	}
	size := image.Pt(unit*s.Width, unit*s.Height)
	origin := rect.Min.Add(rect.Size().Sub(size).Div(2))
	return image.Rectangle{Min: origin, Max: origin.Add(size)}, nil
}

func (s StoryboardSheet) crop(sheet image.Image, index int) (image.Image, error) {
	rect, err := s.cell(sheet.Bounds(), index)
	if err != nil {
		return nil, err
	}
	frame := image.NewRGBA(image.Rectangle{Max: rect.Size()})
	draw.Draw(frame, frame.Bounds(), sheet, rect.Min, draw.Src)
	return frame, nil
}

func (s StoryboardSheet) ImportFrames(ctx context.Context, url string, count int) ([]string, error) {
	data, _, err := energoninput.ReadFileReference(ctx, url, 64<<20)
	if err != nil {
		return nil, err
	}
	config, _, err := image.DecodeConfig(bytes.NewReader(data))
	if err != nil {
		return nil, err
	}
	if int64(config.Width)*int64(config.Height) > 48_000_000 {
		return nil, fmt.Errorf("分镜宫格过大")
	}
	sheet, _, err := image.Decode(bytes.NewReader(data))
	if err != nil {
		return nil, err
	}
	dir, err := os.MkdirTemp("", "storyboard-sheet-")
	if err != nil {
		return nil, err
	}
	defer os.RemoveAll(dir)
	frames := make([]string, count)
	for i := range frames {
		frame, err := s.crop(sheet, i)
		if err != nil {
			return nil, err
		}
		name := fmt.Sprintf("frame-%d.png", i+1)
		path := filepath.Join(dir, name)
		file, err := os.Create(path)
		if err != nil {
			return nil, err
		}
		encodeErr := png.Encode(file, frame)
		closeErr := file.Close()
		if encodeErr != nil {
			return nil, encodeErr
		}
		if closeErr != nil {
			return nil, closeErr
		}
		frames[i], err = importFFmpegVideoFrame(ctx, path, name, "image/png", "分镜首帧")
		if err != nil {
			return nil, err
		}
	}
	return frames, nil
}
