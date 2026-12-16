package processor

import (
	"encoding/binary"
	"fmt"
	"math"
	"math/rand"
	"os"
)

type ffmpegSFXCue struct {
	Type    string  `json:"type"`
	TimeSec float64 `json:"time_sec"`
	Volume  float64 `json:"volume"`
}

// Each cue is a short, stereo PCM input. The composition timeline owns its gain and placement.
func writeFFmpegSFX(path, kind string) (float64, error) {
	const rate = 48000
	duration := map[string]float64{"whoosh": 0.48, "sub_boom": 0.7, "chime": 0.85, "pop": 0.14, "tick": 0.055}[kind]
	if duration == 0 {
		return 0, fmt.Errorf("不支持的音效 %q", kind)
	}
	frames := int(duration * rate)
	data := make([]byte, 44+4*frames)
	le := binary.LittleEndian
	copy(data, "RIFF")
	le.PutUint32(data[4:], uint32(len(data)-8))
	copy(data[8:], "WAVEfmt ")
	le.PutUint32(data[16:], 16)
	le.PutUint16(data[20:], 1)
	le.PutUint16(data[22:], 2)
	le.PutUint32(data[24:], rate)
	le.PutUint32(data[28:], rate*4)
	le.PutUint16(data[32:], 4)
	le.PutUint16(data[34:], 16)
	copy(data[36:], "data")
	le.PutUint32(data[40:], uint32(frames*4))
	rng := rand.New(rand.NewSource(1))
	var noise float64
	for i := 0; i < frames; i++ {
		t := float64(i) / rate
		phase := 2 * math.Pi * t
		var sample float64
		switch kind {
		case "whoosh":
			noise = 0.78*noise + 0.22*(2*rng.Float64()-1)
			sample = noise * math.Pow(math.Sin(math.Pi*t/duration), 2)
		case "sub_boom":
			sample = math.Sin(phase*(82-32*t/duration)) * math.Exp(-6*t)
		case "chime":
			sample = (.65*math.Sin(phase*1046.5) + .35*math.Sin(phase*1568)) * math.Exp(-5*t)
		case "pop":
			sample = math.Sin(phase*(620-240*t/duration)) * math.Exp(-32*t)
		case "tick":
			sample = math.Sin(phase*2300) * math.Exp(-100*t)
		}
		envelope := min(1, t/.003, (duration-t)/.008)
		pcm := uint16(int16(28000 * envelope * sample))
		offset := 44 + 4*i
		le.PutUint16(data[offset:], pcm)
		le.PutUint16(data[offset+2:], pcm)
	}
	return duration, os.WriteFile(path, data, 0600)
}
