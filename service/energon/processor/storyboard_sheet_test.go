package processor

import (
	"image"
	"image/color"
	"image/draw"
	"testing"
)

func TestStoryboardSheetLayoutAndCrop(t *testing.T) {
	for _, tc := range []struct {
		n             int
		ratio         string
		columns, rows int
		aspect        string
	}{{2, "16:9", 1, 2, "1:1"}, {2, "3:4", 2, 1, "1:1"}, {2, "1:1", 2, 1, "16:9"}, {3, "9:16", 2, 2, "9:16"}, {4, "4:3", 2, 2, "4:3"}} {
		s, err := StoryboardSheetLayout(tc.n, tc.ratio)
		if err != nil || s.Columns != tc.columns || s.Rows != tc.rows || s.Aspect != tc.aspect {
			t.Fatal(tc, s, err)
		}
		bounds := image.Rect(0, 0, 1200, 1200)
		for i := 0; i < tc.n; i++ {
			r, err := s.cell(bounds, i)
			w, h := 1200/s.Columns, 1200/s.Rows
			tile := image.Rect(i%s.Columns*w, i/s.Columns*h, (i%s.Columns+1)*w, (i/s.Columns+1)*h)
			if err != nil || r.Dx()*s.Height != r.Dy()*s.Width || r.Min.X < tile.Min.X+w/50 || r.Min.Y < tile.Min.Y+h/50 || r.Max.X > tile.Max.X-w/50 || r.Max.Y > tile.Max.Y-h/50 {
				t.Fatal(tc, r, err)
			}
		}
		if _, err := s.cell(image.Rect(0, 0, 1, 1), 0); err == nil {
			t.Fatal("undersized crop accepted")
		}
	}
}

func TestStoryboardSheetCropKeepsOnlyAssignedPixels(t *testing.T) {
	s, _ := StoryboardSheetLayout(3, "1:1")
	sheet := image.NewRGBA(image.Rect(0, 0, 200, 200))
	draw.Draw(sheet, sheet.Bounds(), image.White, image.Point{}, draw.Src)
	colors := []color.RGBA{{210, 0, 0, 255}, {0, 210, 0, 255}, {0, 0, 210, 255}}
	for i, c := range colors {
		origin := image.Pt(i%2*100, i/2*100)
		draw.Draw(sheet, image.Rect(2, 2, 98, 98).Add(origin), image.NewUniform(c), image.Point{}, draw.Src)
	}
	for i, c := range colors {
		frame, err := s.crop(sheet, i)
		if err != nil {
			t.Fatal(err)
		}
		if frame.Bounds().Size() != image.Pt(96, 96) {
			t.Fatal(frame.Bounds())
		}
		for y := range 96 {
			for x := range 96 {
				if frame.At(x, y) != c {
					t.Fatalf("cell %d at %d,%d", i, x, y)
				}
			}
		}
	}
}
