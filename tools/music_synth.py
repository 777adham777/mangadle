"""Background music, rendered from the same physical models as the sound effects (tools/sfx_synth.py):
koto, shamisen (a bright, buzzing koto), rin bowls, shakuhachi, a low voice pad, taiko. No samples, no oscillator beeps.

Every track is a seamless loop: notes are placed on a circle of LOOP seconds (a note that rings past the end wraps
into the start), and the reverb, filters and limiter are applied circularly, so the master is exactly periodic.
The written file is one period plus EXTRA seconds of the same music, so the player loops from LOOP_AT to
LOOP_AT + LOOP whatever silence a codec adds at the start (mp3 encoder delay) or the end (padding).

Moods, one palette, everything on D:
  title    D yo, 60 BPM: koto, rin, voice pad, one shakuhachi call
  shinobi  D yo, 80 BPM: koto phrases with oshide bends, bass koto, shakuhachi answers (forest village)
  seas     D major pentatonic, 6/8 lilt: shamisen, bass koto oom-pah, soft wood taps (harbour)
  soul     D in-scale, 50 BPM: bowl drone, sparse bent koto, shakuhachi lead, many rin (spirit city at night)
  combat   D minyo minor, 100 BPM: light taiko + shime pulse, koto ostinato, shamisen calls

Run:  python tools/music_synth.py [outdir] [names...]  -> outdir/<name>.ogg + .mp3 (default assets/music),
      masters in scratch/music/wav. Prints LOOP / LOOP_AT, peak, loudness, and the seam check per track.
"""
import os
import subprocess
import sys

import numpy as np
import scipy.signal as sg
from scipy.ndimage import minimum_filter1d, uniform_filter1d
from scipy.io import wavfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sfx_synth as X  # noqa: E402  (instruments, rooms, Mix: one voice for the whole game)

SR = X.SR
OUT = sys.argv[1] if len(sys.argv) > 1 else 'assets/music'
ONLY = sys.argv[2:]
WAV = os.path.join('scratch', 'music', 'wav')
EXTRA = 1.0          # seconds of music past one period in the file (the player loops from LOOP_AT)
TARGET_LUFS = -20.0
PEAK_DB = -3.5

SCALES = {
    'yo': [0, 2, 5, 7, 9],        # D E G A B (the sfx scale)
    'major': [0, 2, 4, 7, 9],     # D E F# A B
    'in': [0, 1, 5, 7, 8],        # D Eb G A Bb
    'minyo': [0, 3, 5, 7, 10],    # D F G A C
}


def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def deg(scale, d, oct_=4):
    """Scale degree d (any integer) from D<oct_>."""
    s = SCALES[scale]
    o, i = divmod(d, len(s))
    return hz(62 + 12 * (oct_ - 4 + o) + s[i])


# ---------- instruments (the sfx models, plus a fast Karplus-Strong) ----------
def ks(f, rng, dur=2.5, t60=1.6, bright=0.55, pluck=0.13, os_=4):
    """sfx_synth.koto, computed block by block (exactly the same recursion, ~100x faster)."""
    fs = SR * os_
    c = 0.25 + 0.7 * bright
    N = int(round(fs / f - (1 - c) / c))
    g = 0.001 ** (1 / (f * t60))
    n = int(dur * fs)
    burst = rng.standard_normal(N)
    burst = sg.lfilter([0.5 + 0.5 * bright], [1, -(0.5 - 0.5 * bright)], burst)
    k = max(1, int(pluck * N))
    burst[k:] -= burst[:-k].copy()
    y = np.zeros(n + N)
    y[:N] = burst
    zi = np.zeros(1)
    for i in range(N, n, N):
        s, zi = sg.lfilter([c], [1, -(1 - c)], y[i - N:i], zi=zi)
        y[i:i + N] += g * s
    y = sg.resample_poly(y[:n], 1, os_)
    body = X.peak(y, 205, 3) * 0.5 + X.peak(y, 390, 4) * 0.35 + X.peak(y, 830, 3) * 0.2
    y = y + body
    return X.ramp_in(y / (np.max(np.abs(y)) + 1e-9), 0.3)


def bend(y, to_ratio, at=0.25, glide=0.14):
    """Oshide: the left hand presses the string behind the bridge after the pluck, the pitch rises."""
    t = np.arange(len(y)) / SR
    u = np.clip((t - at) / glide, 0, 1)
    r = 1 + (to_ratio - 1) * (0.5 - 0.5 * np.cos(np.pi * u))
    pos = np.cumsum(r) - r[0]
    return np.interp(pos, np.arange(len(y)), y, right=0.0)


def koto(f, rng, dur=2.6, t60=1.7, bright=0.55, bend_to=None):
    y = ks(f, rng, dur, t60, bright)
    return bend(y, bend_to / f) if bend_to else y


def shamisen(f, rng, dur=1.2):
    """Bright, short, plucked near the end with a bachi; sawari buzz from an asymmetric fold."""
    y = ks(f, rng, dur, t60=0.75, bright=0.82, pluck=0.06)
    buzz = X.filt(np.tanh(3.5 * np.maximum(y, -0.15)) - 0.5 * y, 'highpass', 1800)
    hit = X.filt(X.noise(dur, rng), 'bandpass', [1500, 6000]) * X.expenv(X.T(dur), 0.006)
    return y + 0.18 * buzz + 0.25 * hit


def bass(f, rng):
    return ks(f, rng, 4.5, t60=3.2, bright=0.35, pluck=0.2)


def rin(f, rng, felt=False, size=0.8):
    return X.bell(f, rng, dur=6.0 * size + 1, size=size, felt=felt)


def bowl_drone(f, rng, dur):
    return X.bell(f, rng, dur=dur, size=4.0, hum=True, felt=True)


_pad_cache = {}


def pad(freqs, dur, seed):
    """A low wordless voice chord (sfx_synth.choir), slow swell and slow release, darkened."""
    key = (tuple(round(f, 2) for f in freqs), round(dur, 2), seed)
    if key not in _pad_cache:
        rng = np.random.default_rng(seed)
        x = X.choir(rng, freqs, dur, attack=dur * 0.35, t60=60)
        n = len(x)
        rel = int(dur * 0.4 * SR)
        x[n - rel:] *= 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, rel))
        _pad_cache[key] = X.filt(x, 'lowpass', 1400)
    return _pad_cache[key]


# ---------- composition ----------
class Track:
    def __init__(self, name, loop, ir, wet):
        self.name, self.loop, self.ir, self.wet = name, loop, ir, wet
        self.m = X.Mix(loop + 30)

    def add(self, x, at, gain, pan=0.0):
        self.m.add(x, at=at % self.loop, gain=gain, pan=pan)


def phrase_rhythm(rng, slots, density, first=True):
    hits = [s for s in range(slots) if (s == 0 and first) or rng.random() < density]
    return hits or [0]


def melody(tr, rng, scale, bar, bars, slots, lo, hi, density, play, gain, pan, rest_every=4, oct_=4,
           bends=0.0, doubles=0.0, graces=0.0, phrase_bars=4, swing=0.0, start=0):
    """Call (2 bars) and answer (the call, its tail re-walked to land on D or A). Then a rest phrase now and then."""
    step = bar / slots
    sc = SCALES[scale]
    for p0 in range(start, bars, phrase_bars):
        if rest_every and (p0 // phrase_bars) % rest_every == rest_every - 1:
            continue
        half = phrase_bars // 2
        call = []
        d = int(rng.integers(lo + 1, hi))
        for b in range(half):
            for s in phrase_rhythm(rng, slots, density, first=(b == 0)):
                d = int(np.clip(d + rng.choice([-2, -1, -1, 1, 1, 2, 0]), lo, hi))
                call.append((b * slots + s, d))
        answer = list(call)
        k = max(1, len(answer) // 3)
        d = answer[-k - 1][1] if len(answer) > k else d
        for j in range(len(answer) - k, len(answer)):
            d = int(np.clip(d + rng.choice([-2, -1, 1]), lo, hi))
            answer[j] = (answer[j][0], d)
        homes = [z for z in range(lo, hi + 1) if z % 5 in (0, 3)]   # the phrase comes home on D or A
        answer[-1] = (answer[-1][0], min(homes, key=lambda z: abs(z - answer[-1][1])))
        for part, off in ((call, 0), (answer, half)):
            for j, (slot, dg) in enumerate(part):
                t = (p0 + off) * bar + slot * step
                if swing and slot % 2:
                    t += swing * step
                t += rng.normal(0, 0.008)
                f = deg(scale, dg, oct_)
                v = gain * rng.uniform(0.7, 1.0) * (1.15 if slot == 0 else 1)
                pn = pan + rng.uniform(-0.15, 0.15)
                last = part is answer and j == len(part) - 1
                if rng.random() < graces:
                    tr.add(play(deg(scale, dg - 1, oct_), rng, dur=0.8), t - 0.06, v * 0.5, pn)
                bt = deg(scale, dg + 1, oct_) if (rng.random() < bends and not last) else None
                tr.add(play(f, rng, bend_to=bt) if bt else play(f, rng), t, v, pn)
                if last or rng.random() < doubles:
                    tr.add(play(f * 2, rng), t + 0.012, v * 0.45, -pn)


def shaku_phrase(tr, rng, scale, at, degs, lens, gain, pan=0.15, oct_=4):
    notes, t = [], 0.0
    for d, L in zip(degs, lens):
        notes.append((deg(scale, d, oct_), t, t + L))
        t += L
    x = X.shakuhachi(rng, notes, t + 0.4)
    tr.add(X.filt(x, 'lowpass', 5000), at, gain, pan)


def kplay(bright=0.55, t60=1.7):
    return lambda f, rng, dur=2.6, bend_to=None: koto(f, rng, dur=dur, t60=t60, bright=bright, bend_to=bend_to)


def splay(f, rng, dur=1.2, bend_to=None):
    y = shamisen(f, rng, dur)
    return bend(y, bend_to / f, at=0.12, glide=0.08) if bend_to else y


# ---------- the tracks ----------
def t_title():
    rng = np.random.default_rng(11)
    bar, bars = 4.0, 16
    tr = Track('title', bar * bars, X.TEMPLE, 0.42)
    for b in range(0, bars, 4):  # voice pad: D-A, then G-D, a slow breath
        ch = [deg('yo', -5, 4), deg('yo', -2, 4)] if (b // 4) % 2 == 0 else [deg('yo', -8, 4), deg('yo', -5, 4)]
        tr.add(pad(ch, bar * 5, 1 + (b // 4) % 2), b * bar - bar * 0.5, 0.20, 0.0)
    for b in range(0, bars, 2):
        tr.add(bass(deg('yo', -5 if b % 8 < 4 else -8, 4), rng), b * bar, 0.33, -0.25)
    melody(tr, rng, 'yo', bar, bars, 8, 3, 10, 0.18, kplay(0.55, 2.0), 0.42, 0.15, rest_every=2, bends=0.15, doubles=0.1)
    for b in (0, 8):
        tr.add(rin(deg('yo', 5, 4), rng, size=0.9), b * bar + 0.02, 0.16, -0.2)
    tr.add(rin(deg('yo', 8, 4), rng, felt=True, size=0.6), 6 * bar, 0.12, 0.3)
    shaku_phrase(tr, rng, 'yo', 4 * bar + 1.0, [3, 4, 5, 3], [1.4, 0.9, 2.6, 2.4], 0.16)
    shaku_phrase(tr, rng, 'yo', 12 * bar + 1.0, [5, 4, 2, 3], [1.2, 1.2, 1.6, 3.0], 0.14)
    return tr


def t_shinobi():
    rng = np.random.default_rng(21)
    bar, bars = 3.0, 32           # 80 BPM, 4/4
    tr = Track('shinobi', bar * bars, X.HALL, 0.32)
    for b in range(0, bars, 4):
        ch = [deg('yo', -5, 4), deg('yo', -2, 4)] if (b // 4) % 4 != 2 else [deg('yo', -3, 4), deg('yo', 0, 4)]
        tr.add(pad(ch, bar * 5, 3 + (b // 4) % 4 // 2), b * bar - bar * 0.5, 0.12, 0.0)
    roots = [-5, -5, -3, -5, -8, -5, -3, -5]
    for b in range(bars):
        if b % 2 == 0:
            tr.add(bass(deg('yo', roots[(b // 4) % len(roots)], 4), rng), b * bar, 0.36, -0.3)
        if b % 4 == 1:
            tr.add(bass(deg('yo', roots[(b // 4) % len(roots)] + 3, 4), rng), b * bar + bar * 0.5, 0.22, -0.3)
    melody(tr, rng, 'yo', bar, bars, 8, 3, 11, 0.32, kplay(0.57, 1.6), 0.45, 0.2, rest_every=4,
           bends=0.18, doubles=0.06, graces=0.08)
    for p in (8, 24):  # shakuhachi answers in the koto's rest phrases... and over the next one, softly
        degs = [[3, 5, 4, 2, 3], [5, 7, 6, 5, 3]][p // 16]
        shaku_phrase(tr, rng, 'yo', (p + 4) * bar - 1.0, degs, [0.9, 1.1, 0.8, 1.6, 3.2], 0.17)
    for b in range(0, bars, 8):
        tr.add(rin(deg('yo', 5, 4), rng, felt=True, size=0.7), b * bar, 0.11, 0.35)
    return tr


def t_seas():
    rng = np.random.default_rng(31)
    bar, bars = 2.0, 48           # 6/8, dotted quarter = 60
    tr = Track('seas', bar * bars, X.ROOM_M, 0.22)
    prog = [0, 0, -2, -1, 0, 0, -2, -3]            # degrees of the major pentatonic, under the oom-pah
    for b in range(bars):
        r = prog[(b // 2) % len(prog)] - 5
        tr.add(bass(deg('major', r, 4), rng), b * bar, 0.34, -0.25)
        tr.add(ks(deg('major', r + 3, 4), rng, 1.6, t60=1.0, bright=0.45), b * bar + bar / 2, 0.16, -0.1)
        if b % 2 == 1:
            tr.add(X.wood(rng.uniform(560, 620), rng, dur=0.12, hard=0.35), b * bar + bar * 5 / 6, 0.12, 0.4)
    melody(tr, rng, 'major', bar, bars, 6, 4, 11, 0.42, splay, 0.40, 0.15, rest_every=3, phrase_bars=4,
           bends=0.10, doubles=0.0, graces=0.12)
    for b in range(4, bars, 16):  # a high koto answer across the water
        melody(tr, np.random.default_rng(300 + b), 'major', bar, b + 4, 6, 7, 12, 0.3, kplay(0.6, 2.0), 0.24,
               -0.35, rest_every=0, start=b)
    for b in range(0, bars, 12):
        tr.add(rin(deg('major', 5, 4), rng, size=0.6), b * bar, 0.10, 0.3)
    return tr


def t_soul():
    rng = np.random.default_rng(41)
    bar, bars = 4.8, 20           # 50 BPM, 4/4
    tr = Track('soul', bar * bars, X.TEMPLE, 0.48)
    for b in range(0, bars, 2):
        f = deg('in', -5, 3) if b % 4 == 0 else deg('in', -2, 3)   # D3 / A2 bowls
        tr.add(bowl_drone(f * 2, rng, bar * 4), b * bar, 0.22, -0.1 if b % 4 else 0.1)
    for b in range(0, bars, 4):
        tr.add(pad([deg('in', -5, 4), deg('in', -2, 4)], bar * 5, 5), b * bar - bar * 0.5, 0.08, 0.0)
    melody(tr, rng, 'in', bar, bars, 8, 2, 9, 0.16, kplay(0.5, 2.2), 0.38, -0.2, rest_every=2,
           bends=0.35, doubles=0.0, graces=0.05)
    for p, degs, lens in ((2, [3, 4, 3, 1, 0], [1.6, 1.0, 1.2, 1.4, 3.6]), (10, [5, 4, 3, 4, 3], [1.4, 0.8, 1.8, 1.0, 3.8]),
                          (14, [3, 1, 2, 0], [2.0, 1.4, 1.2, 4.2])):
        shaku_phrase(tr, rng, 'in', p * bar + 0.6, degs, lens, 0.2, pan=0.2)
    for b in range(bars):
        if rng.random() < 0.45:
            tr.add(rin(deg('in', int(rng.choice([5, 7, 8, 10])), 4), rng, felt=rng.random() < 0.5,
                       size=rng.uniform(0.5, 0.9)), b * bar + rng.uniform(0, bar), 0.09, rng.uniform(-0.5, 0.5))
    return tr


def t_combat():
    rng = np.random.default_rng(51)
    bar, bars = 2.4, 40           # 100 BPM, 4/4
    tr = Track('combat', bar * bars, X.ROOM_M, 0.18)
    q = bar / 4
    for b in range(bars):
        sect = (b // 8) % 5        # one quieter stretch so the pulse breathes
        quiet = sect == 3
        tr.add(X.taiko(70, rng, dur=1.4, vel=0.6), b * bar, 0.30 if quiet else 0.45)
        if not quiet:
            tr.add(X.taiko(76, rng, dur=1.0, vel=0.35), b * bar + 2 * q, 0.22, 0.1)
            if b % 4 == 3:
                tr.add(X.taiko(82, rng, dur=0.8, vel=0.5), b * bar + 3.5 * q, 0.24, -0.1)
        for e in range(8):
            if quiet and e % 2:
                continue
            v = 0.5 if e % 2 == 0 else 0.25
            tr.add(X.taiko(300 * rng.uniform(0.98, 1.02), rng, dur=0.25, vel=v), b * bar + e * q / 2 + rng.normal(0, 0.004),
                   0.07 if e % 2 == 0 else 0.04, 0.45)
    riff = [(0, 0), (2, 0), (3, 2), (4, 1), (6, 0), (7, -1)]   # 2-bar koto ostinato in eighths
    for b in range(0, bars, 2):
        sh = 0 if (b // 8) % 2 == 0 else -1
        for s, dg in riff + [(8 + s, dg + (1 if s > 3 else 0)) for s, dg in riff]:
            tr.add(ks(deg('minyo', dg + sh, 3), rng, 1.4, t60=0.9, bright=0.5), b * bar + s * q / 2 + rng.normal(0, 0.005),
                   0.22 if s % 8 else 0.28, -0.2)
    melody(tr, rng, 'minyo', bar, bars, 8, 5, 11, 0.35, splay, 0.30, 0.25, rest_every=2, phrase_bars=4,
           bends=0.12, graces=0.1)
    for b in (0, 16, 32):
        tr.add(rin(deg('minyo', 5, 4), rng, size=0.5), b * bar, 0.08, -0.3)
    return tr


TRACKS = {'title': t_title, 'shinobi': t_shinobi, 'seas': t_seas, 'soul': t_soul, 'combat': t_combat}


# ---------- circular mastering ----------
def circ(x, fn):
    """Apply fn to three copies end to end and keep the middle: the result is exactly periodic."""
    n = x.shape[1]
    y = fn(np.concatenate([x, x, x], axis=1))
    return y[:, n:2 * n]


def biquad_shelf(f0, gain_db, q):
    A = 10 ** (gain_db / 40)
    w = 2 * np.pi * f0 / SR
    al = np.sin(w) / (2 * q)
    cs = np.cos(w)
    b = [A * ((A + 1) + (A - 1) * cs + 2 * np.sqrt(A) * al), -2 * A * ((A - 1) + (A + 1) * cs),
         A * ((A + 1) + (A - 1) * cs - 2 * np.sqrt(A) * al)]
    a = [(A + 1) - (A - 1) * cs + 2 * np.sqrt(A) * al, 2 * ((A - 1) - (A + 1) * cs), (A + 1) - (A - 1) * cs - 2 * np.sqrt(A) * al]
    return np.array(b) / a[0], np.array(a) / a[0]


def lufs(x):
    """BS.1770 integrated loudness (K-weighting, 400 ms blocks, absolute + relative gates)."""
    b, a = biquad_shelf(1681.97, 4.0, 0.7071)
    k = np.array([X.filt(sg.lfilter(b, a, c), 'highpass', 38.1) for c in x])
    blk, hop = int(0.4 * SR), int(0.1 * SR)
    ms = np.array([np.sum(np.mean(k[:, i:i + blk] ** 2, axis=1)) for i in range(0, k.shape[1] - blk, hop)])
    L = -0.691 + 10 * np.log10(ms + 1e-12)
    ms = ms[L > -70]
    rel = -0.691 + 10 * np.log10(np.mean(ms)) - 10
    ms = ms[-0.691 + 10 * np.log10(ms) > rel]
    return -0.691 + 10 * np.log10(np.mean(ms))


def limit(x, thr):
    a = np.max(np.abs(x), axis=0)
    need = np.minimum(1.0, thr / np.maximum(a, 1e-9))
    w = int(0.006 * SR)
    g = uniform_filter1d(minimum_filter1d(need, 2 * w + 1), w)   # never above what each sample needs
    g = uniform_filter1d(minimum_filter1d(g, 2 * w + 1), w)
    return x * np.minimum(g, need)


def render(name):
    tr = TRACKS[name]()
    n = int(round(tr.loop * SR))
    b = tr.m.b
    x = b[:, :n].copy()
    tail = b[:, n:]
    for i in range(0, tail.shape[1], n):           # wrap everything that rings past the end into the start
        seg = tail[:, i:i + n]
        x[:, :seg.shape[1]] += seg
    x = circ(x, lambda y: X.reverb(y, tr.ir, tr.wet)[:, :y.shape[1]])
    x = circ(x, lambda y: np.array([X.filt(c, 'highpass', 35) for c in y]))
    x *= X.db(TARGET_LUFS - lufs(x))
    x = circ(x, lambda y: limit(y, X.db(PEAK_DB)))
    loud = lufs(x)
    # The loop may start anywhere on the circle: put the seam (and the file's first sound) in the quietest 100 ms.
    e = uniform_filter1d(np.sum(x ** 2, axis=0), int(0.1 * SR), mode='wrap')
    x = np.roll(x, -int(np.argmin(e)), axis=1)

    # seam check on the master: the jump from the last sample to the first vs. ordinary sample steps
    d = np.abs(np.diff(x, axis=1))
    seam = np.max(np.abs(x[:, 0] - x[:, -1]))
    w = int(0.05 * SR)
    rms = lambda s: 20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-12)  # noqa: E731
    out = np.concatenate([x, x[:, :int(EXTRA * SR)]], axis=1)
    os.makedirs(WAV, exist_ok=True)
    os.makedirs(OUT, exist_ok=True)
    wp = os.path.join(WAV, name + '.wav')
    wavfile.write(wp, SR, (out.T * 32767).astype(np.int16))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wp, '-c:a', 'libvorbis', '-q:a', '3',
                    os.path.join(OUT, name + '.ogg')], check=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wp, '-c:a', 'libmp3lame', '-b:a', '96k',
                    os.path.join(OUT, name + '.mp3')], check=True)
    kb = [os.path.getsize(os.path.join(OUT, name + e)) // 1024 for e in ('.ogg', '.mp3')]
    print(f'{name:8s} loop {tr.loop:6.2f}s  peak {20 * np.log10(np.max(np.abs(x))):6.2f} dBFS  '
          f'{loud:6.2f} LUFS  rms end/start {rms(x[:, -w:]):6.1f}/{rms(x[:, :w]):6.1f} dB  '
          f'seam step {seam:.4f} (p99.9 step {np.quantile(d, 0.999):.4f})  ogg {kb[0]} KB  mp3 {kb[1]} KB')
    return tr.loop


if __name__ == '__main__':
    for nm in TRACKS:
        if not ONLY or nm in ONLY:
            render(nm)
