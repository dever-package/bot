package test

import (
	"bytes"
	"context"
	"encoding/json"
	"strings"
	"testing"

	botmodel "github.com/dever-package/bot/model/energon"
	botinput "github.com/dever-package/bot/service/energon/input"
	botadapters "github.com/dever-package/bot/service/energon/protocol/adapters"
)

type museVideoRepository struct {
	powerParamCompatibilityRepository
}

func (museVideoRepository) ParamOptionsByParam(_ context.Context, paramID uint64) []botmodel.ParamOption {
	if paramID != botmodel.ParamReferenceModeID {
		return nil
	}
	return []botmodel.ParamOption{
		{ID: 1001, ParamID: paramID, Value: botmodel.ReferenceModeFrames, Sort: 1},
		{ID: 1002, ParamID: paramID, Value: botmodel.ReferenceModeReferences, Sort: 2},
		{ID: 1003, ParamID: paramID, Value: botmodel.ReferenceModeTransition, Sort: 3},
	}
}

func TestMuseVideoReferencePayload(t *testing.T) {
	const (
		modeID     = botmodel.ParamReferenceModeID
		firstID    = botmodel.ParamFirstFrameID
		lastID     = botmodel.ParamLastFrameID
		imagesID   = botmodel.ParamImagesID
		pair       = botmodel.ReferenceModeTransition
		references = botmodel.ReferenceModeReferences
		black      = "R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAkQBADs="
		white      = "R0lGODlhAQABAIAAAP///wAAACwAAAAAAQABAAACAkQBADs="
		first      = "data:image/GIF;base64," + black
		last       = "data:image/GIF;base64," + white
		wantFirst  = "data:image/gif;base64," + black
		wantLast   = "data:image/gif;base64," + white
	)
	repo := museVideoRepository{powerParamCompatibilityRepository{
		params: map[uint64]botmodel.Param{
			modeID:   {ID: modeID, Key: "referenceMode", Type: "option", ValueType: "string", DefaultValue: botmodel.ReferenceModeFrames, Status: 1},
			firstID:  {ID: firstID, Key: "firstFrame", Name: "首帧", Type: "file", MaxFiles: 1, Status: 1},
			lastID:   {ID: lastID, Key: "lastFrame", Name: "尾帧", Type: "file", MaxFiles: 1, Status: 1},
			imagesID: {ID: imagesID, Key: "images", Type: "files", MaxFiles: 9, Status: 1},
		},
		powerParams: []botmodel.PowerParam{
			{ID: 39, ParamID: modeID, Show: botmodel.PowerParamShowBySource, Status: 1},
			{ID: 8, ParamID: firstID, Show: botmodel.PowerParamShowBySource, Status: 2},
			{ID: 33, ParamID: lastID, Show: botmodel.PowerParamShowBySource, Status: 2},
			{ID: 32, ParamID: imagesID, Show: botmodel.PowerParamShowBySource, Status: 2},
		},
		serviceParams: []botmodel.ServiceParam{
			{ID: 1, ParamID: imagesID, Key: "images", ParamRule: botmodel.ServiceParamRuleAttachment, Mapping: "[1,2,3,4,5,6,7,8,9,10]", FileValueFormat: "data_url", ActiveWhenParamID: modeID, ActiveWhenValue: references, Status: 1},
			{ID: 2, ParamID: firstID, Key: "first_frame", ParamRule: botmodel.ServiceParamRuleAttachment, Mapping: "[1]", FileValueFormat: "data_url", ActiveWhenParamID: modeID, ActiveWhenValue: pair, Status: 1},
			{ID: 3, ParamID: lastID, Key: "last_frame", ParamRule: botmodel.ServiceParamRuleAttachment, Mapping: "[1]", FileValueFormat: "data_url", ActiveWhenParamID: modeID, ActiveWhenValue: pair, Status: 1},
		},
	}}
	for _, tc := range []struct {
		name      string
		values    map[string]any
		wantBody  map[string]any
		wantError string
	}{
		{"transition", map[string]any{"referenceMode": pair, "firstFrame": first, "lastFrame": last}, map[string]any{"first_frame": wantFirst, "last_frame": wantLast}, ""},
		{"one_reference", map[string]any{"referenceMode": references, "images": []string{first}}, map[string]any{"images": []string{wantFirst}}, ""},
		{"two_references", map[string]any{"referenceMode": references, "images": []string{last, first}}, map[string]any{"images": []string{wantLast, wantFirst}}, ""},
		{"ten_references", map[string]any{"images": []string{first, last, first, last, first, last, first, last, first, last}}, map[string]any{"images": []string{wantFirst, wantLast, wantFirst, wantLast, wantFirst, wantLast, wantFirst, wantLast, wantFirst, wantLast}}, ""},
		{"too_many_references", map[string]any{"images": []string{first, last, first, last, first, last, first, last, first, last, first}}, nil, "10"},
		{"default_one_reference", map[string]any{"images": []string{first}}, map[string]any{"images": []string{wantFirst}}, ""},
		{"missing_first_frame", map[string]any{"referenceMode": pair, "lastFrame": last}, nil, "首帧"},
		{"missing_last_frame", map[string]any{"referenceMode": pair, "firstFrame": first}, nil, "尾帧"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			input := openAIVideoInput("https://muse.example.invalid/v1")
			input.Service.Path = "videos"
			input.ServiceAPI = "muse-video"
			input.Request.Input = tc.values
			input.Request.Input["prompt"] = "Fade between the two colors"
			mapped, err := botinput.BuildMapped(context.Background(), repo, input.Request, botinput.Target{Kind: "video", PowerID: 201, ServiceID: 301})
			if tc.wantError != "" {
				if err == nil || !strings.Contains(err.Error(), tc.wantError) {
					t.Fatalf("mapping error = %v; want missing %s", err, tc.wantError)
				}
				return
			}
			if err != nil {
				t.Fatal(err)
			}
			input.Mapped = mapped
			request, err := (botadapters.OpenAIAdapter{}).BuildNativeRequest(input)
			if err != nil {
				t.Fatal(err)
			}
			tc.wantBody["model"] = "muse-video"
			tc.wantBody["prompt"] = input.Request.Input["prompt"]
			want, err := json.Marshal(tc.wantBody)
			if err != nil {
				t.Fatal(err)
			}
			got, err := json.Marshal(request.Body)
			if err != nil {
				t.Fatal(err)
			}
			if !bytes.Equal(got, want) {
				t.Errorf("native payload = %s; want %s", got, want)
			}
		})
	}
}
