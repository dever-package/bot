package processor

import (
	"bytes"
	"context"
	"encoding/binary"
	"fmt"
	"math"
	"math/cmplx"
	"os/exec"
	"slices"
	"strconv"
)

const (
	adrBedSampleRate = 24000
	adrBedFFTSize    = 1024
	adrBedHopSize    = 128
)

// buildADRBackgroundBed removes only the original actor's voice inside [speechStart, speechEnd]
// using the HDemucs vocal stem plus secondary STFT spectral masking, preserves every sample
// outside the dialogue window bit-for-bit, and smoothly restores speech-window background
// loudness so room ambience and sound effects remain continuous while the character speaks.
func buildADRBackgroundBed(
	ctx context.Context,
	origMediaPath string,
	vocalStemPath string,
	trimStart float64,
	clipDur float64,
	speechStart float64,
	speechEnd float64,
	outWAV string,
) error {
	orig, err := readMonoFloat32PCM(ctx, origMediaPath, trimStart, clipDur, adrBedSampleRate)
	if err != nil {
		return fmt.Errorf("读取原片音轨失败: %w", err)
	}
	if len(orig) == 0 {
		return fmt.Errorf("原片音轨为空")
	}
	vocal, err := readMonoFloat32PCM(ctx, vocalStemPath, 0, clipDur, adrBedSampleRate)
	if err != nil {
		return fmt.Errorf("读取分离人声轨失败: %w", err)
	}
	bed := separateADRBackgroundSamples(orig, vocal, adrBedSampleRate, speechStart, speechEnd)
	return writeMonoFloat32WAV(ctx, bed, adrBedSampleRate, outWAV)
}

func readMonoFloat32PCM(ctx context.Context, mediaPath string, trimStart, clipDur float64, sampleRate int) ([]float32, error) {
	args := []string{"-v", "error", "-i", mediaPath, "-vn"}
	if trimStart > 0 || clipDur > 0 {
		var af string
		if clipDur > 0 {
			af = fmt.Sprintf("atrim=start=%.3f:duration=%.3f,asetpts=PTS-STARTPTS", math.Max(0, trimStart), clipDur)
		} else {
			af = fmt.Sprintf("atrim=start=%.3f,asetpts=PTS-STARTPTS", math.Max(0, trimStart))
		}
		args = append(args, "-af", af)
	}
	args = append(args, "-ar", strconv.Itoa(sampleRate), "-ac", "1", "-f", "f32le", "-")
	raw, err := exec.CommandContext(ctx, "ffmpeg", args...).Output()
	if err != nil {
		return nil, err
	}
	n := len(raw) / 4
	samples := make([]float32, n)
	for i := 0; i < n; i++ {
		samples[i] = math.Float32frombits(binary.LittleEndian.Uint32(raw[i*4 : i*4+4]))
	}
	return samples, nil
}

func writeMonoFloat32WAV(ctx context.Context, samples []float32, sampleRate int, outWAV string) error {
	buf := make([]byte, len(samples)*4)
	for i, v := range samples {
		binary.LittleEndian.PutUint32(buf[i*4:i*4+4], math.Float32bits(v))
	}
	cmd := exec.CommandContext(
		ctx, "ffmpeg", "-y", "-v", "error",
		"-f", "f32le", "-ar", strconv.Itoa(sampleRate), "-ac", "1", "-i", "pipe:0",
		"-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", outWAV,
	)
	cmd.Stdin = bytes.NewReader(buf)
	if out, err := cmd.CombinedOutput(); err != nil {
		return fmt.Errorf("写出背景环境音轨失败: %w (%s)", err, string(out))
	}
	return nil
}

// separateADRBackgroundSamples executes pure-Go STFT secondary vocal suppression inside
// [speechStart, speechEnd] with exact original sample preservation outside the window
// and adaptive smooth background loudness restoration during dialogue.
func separateADRBackgroundSamples(orig, vocal []float32, sampleRate int, speechStart, speechEnd float64) []float32 {
	n := len(orig)
	if n == 0 {
		return nil
	}
	bed := make([]float32, n)
	copy(bed, orig)
	if len(vocal) == 0 || speechEnd <= speechStart+0.02 || n < adrBedFFTSize {
		return bed
	}

	track := make([]float64, n)
	copyLen := min(n, len(vocal))
	for i := 0; i < copyLen; i++ {
		track[i] = float64(vocal[i])
	}

	fade := buildTrapezoidEnvelope(n, sampleRate, speechStart, speechEnd, 0.08)
	win := makeHannWindow(adrBedFFTSize)
	numFrames := (n-adrBedFFTSize)/adrBedHopSize + 1
	bins := adrBedFFTSize/2 + 1

	mixSpecs := make([][]complex128, numFrames)
	speechSpecs := make([][]complex128, numFrames)
	resSpecs := make([][]complex128, numFrames)
	outsideFrames := make([]int, 0, numFrames)

	bufA := make([]complex128, adrBedFFTSize)
	bufB := make([]complex128, adrBedFFTSize)
	for f := 0; f < numFrames; f++ {
		base := f * adrBedHopSize
		for k := 0; k < adrBedFFTSize; k++ {
			w := win[k]
			bufA[k] = complex(float64(orig[base+k])*w, 0)
			bufB[k] = complex(track[base+k]*w, 0)
		}
		fftRadix2(bufA, false)
		fftRadix2(bufB, false)
		m := make([]complex128, bins)
		s := make([]complex128, bins)
		r := make([]complex128, bins)
		for k := 0; k < bins; k++ {
			m[k] = bufA[k]
			s[k] = bufB[k]
			r[k] = bufA[k] - bufB[k]
		}
		mixSpecs[f] = m
		speechSpecs[f] = s
		resSpecs[f] = r
		center := base + adrBedFFTSize/2
		if center < n && fade[center] == 0 {
			outsideFrames = append(outsideFrames, f)
		}
	}

	// Build smoothed ambient reference magnitude spectrum from non-dialogue frames
	// (falling back to 10th-percentile residual magnitude if the entire clip is speech).
	refMag := make([]float64, bins)
	scratch := make([]float64, 0, max(len(outsideFrames), numFrames))
	for k := 0; k < bins; k++ {
		scratch = scratch[:0]
		if len(outsideFrames) > 0 {
			for _, f := range outsideFrames {
				scratch = append(scratch, cmplx.Abs(mixSpecs[f][k]))
			}
			slices.Sort(scratch)
			refMag[k] = scratch[len(scratch)/2]
		} else {
			for f := 0; f < numFrames; f++ {
				scratch = append(scratch, cmplx.Abs(resSpecs[f][k]))
			}
			slices.Sort(scratch)
			refMag[k] = scratch[len(scratch)/10]
		}
	}
	refPow := make([]float64, bins)
	for k := 0; k < bins; k++ {
		refPow[k] = refMag[k] * refMag[k]
	}
	refSmooth := make([]float64, bins)
	for k := 0; k < bins; k++ {
		var sum float64
		for d := -3; d <= 3; d++ {
			idx := k + d
			if idx >= 0 && idx < bins {
				sum += refPow[idx]
			}
		}
		refSmooth[k] = math.Sqrt(sum / 7.0)
	}

	// Apply Wiener + ambient-floor mask and overlap-add back to time domain.
	acc := make([]float64, n)
	weight := make([]float64, n)
	ifftBuf := make([]complex128, adrBedFFTSize)
	for f := 0; f < numFrames; f++ {
		mRes := resSpecs[f]
		mSp := speechSpecs[f]
		for k := 0; k < bins; k++ {
			resVal := mRes[k]
			resAbs := cmplx.Abs(resVal)
			spAbs := cmplx.Abs(mSp[k])
			energy := resAbs * resAbs
			mask := energy / (energy + 2.0*spAbs*spAbs + 1e-10)
			ref := refSmooth[k]
			gain := math.Min(1.0, 1.6*ref/(resAbs+1e-9))
			floorPart := gain * math.Min(1.0, math.Pow(ref/(spAbs+1e-8), 0.65))
			wMask := math.Max(mask*mask, floorPart)
			ifftBuf[k] = resVal * complex(wMask, 0)
		}
		for k := 1; k < adrBedFFTSize/2; k++ {
			ifftBuf[adrBedFFTSize-k] = cmplx.Conj(ifftBuf[k])
		}
		fftRadix2(ifftBuf, true)
		base := f * adrBedHopSize
		for k := 0; k < adrBedFFTSize; k++ {
			w := win[k]
			acc[base+k] += real(ifftBuf[k]) * w
			weight[base+k] += w * w
		}
	}

	for i := 0; i < n; i++ {
		if fade[i] == 0 {
			bed[i] = orig[i]
			continue
		}
		sep := acc[i] / math.Max(weight[i], 1e-6)
		o := float64(orig[i])
		bed[i] = float32(o + (sep-o)*fade[i])
	}

	// Smoothly restore speech-window background loudness when vocal suppression dipped
	// the ambience noticeably below the surrounding scene bed (matching the approved roomfx-bed).
	outsideDB, hasOut := medianBlockRMSDB(orig, fade, sampleRate, true)
	insideDB, hasIn := medianBlockRMSDB(bed, fade, sampleRate, false)
	if hasOut && hasIn && outsideDB > -75.0 && insideDB < outsideDB-1.5 {
		restoreDB := math.Min(12.0, math.Max(0, outsideDB-insideDB))
		restoreFade := buildTrapezoidEnvelope(n, sampleRate, speechStart, speechEnd, 0.24)
		for i := 0; i < n; i++ {
			if restoreFade[i] <= 0 {
				continue
			}
			v := float64(bed[i]) * math.Pow(10.0, restoreDB*restoreFade[i]/20.0)
			if v > 0.98 {
				v = 0.98
			} else if v < -0.98 {
				v = -0.98
			}
			bed[i] = float32(v)
		}
	}
	return bed
}

func buildTrapezoidEnvelope(n, sampleRate int, start, end, ramp float64) []float64 {
	env := make([]float64, n)
	dur := end - start
	if dur <= 0 {
		return env
	}
	r := math.Min(ramp, dur*0.45)
	if r < 0.005 {
		r = 0.005
	}
	p0, p1, p2, p3 := start, start+r, end-r, end
	invRate := 1.0 / float64(sampleRate)
	for i := 0; i < n; i++ {
		t := float64(i) * invRate
		switch {
		case t <= p0 || t >= p3:
			env[i] = 0
		case t < p1:
			env[i] = (t - p0) / (p1 - p0)
		case t <= p2:
			env[i] = 1
		default:
			env[i] = (p3 - t) / (p3 - p2)
		}
	}
	return env
}

func medianBlockRMSDB(samples []float32, fade []float64, sampleRate int, outside bool) (float64, bool) {
	block := max(1, sampleRate/4) // 250ms blocks
	var dbs []float64
	for i := 0; i+block <= len(samples); i += block {
		match := 0
		var sumSq float64
		for j := i; j < i+block; j++ {
			if (outside && fade[j] == 0) || (!outside && fade[j] >= 0.8) {
				match++
				v := float64(samples[j])
				sumSq += v * v
			}
		}
		if match < block/2 {
			continue
		}
		rmsSq := sumSq / float64(match)
		dbs = append(dbs, 10.0*math.Log10(rmsSq+1e-11))
	}
	if len(dbs) == 0 {
		return 0, false
	}
	slices.Sort(dbs)
	return dbs[len(dbs)/2], true
}

func makeHannWindow(n int) []float64 {
	w := make([]float64, n)
	if n <= 1 {
		for i := range w {
			w[i] = 1
		}
		return w
	}
	scale := 2.0 * math.Pi / float64(n-1)
	for i := 0; i < n; i++ {
		w[i] = 0.5 * (1.0 - math.Cos(scale*float64(i)))
	}
	return w
}

// fftRadix2 computes an in-place Cooley-Tukey radix-2 FFT (or IFFT when inverse=true).
func fftRadix2(a []complex128, inverse bool) {
	n := len(a)
	for i, j := 1, 0; i < n; i++ {
		bit := n >> 1
		for ; j&bit != 0; bit >>= 1 {
			j ^= bit
		}
		j ^= bit
		if i < j {
			a[i], a[j] = a[j], a[i]
		}
	}
	sign := -2.0 * math.Pi
	if inverse {
		sign = 2.0 * math.Pi
	}
	for length := 2; length <= n; length <<= 1 {
		ang := sign / float64(length)
		wlen := complex(math.Cos(ang), math.Sin(ang))
		half := length >> 1
		for i := 0; i < n; i += length {
			w := complex(1.0, 0.0)
			for j := 0; j < half; j++ {
				u := a[i+j]
				v := a[i+j+half] * w
				a[i+j] = u + v
				a[i+j+half] = u - v
				w *= wlen
			}
		}
	}
	if inverse {
		invN := complex(1.0/float64(n), 0)
		for i := range a {
			a[i] *= invN
		}
	}
}
