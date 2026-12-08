# Phoneme cut test (owner, 8 Dec 2026: "use the current word family words we have and try to
# successfully cut out A-Z phonemes"). Cuts each letter's sound out of the pack's word-alone clips
# (Kokoro af_heart, ludimi-literacy release/manifest.json), so the letter sounds match the word voice.
#   Onset consonants: the part of the word before the vowel. Voiceless ones (c f h k p s t) end where
#   voicing starts; voiced ones end at the biggest spectral change in the first 250 ms.
#   Stops (b c d g k p t) also get a "soft" cut that keeps 45 ms of the vowel, as teachers say them.
#   Vowels: the voiced middle of a word that ends in a voiceless stop (cat, bed, sit, hot, cut).
#   Codas: z from "his", x (ks) from "six", the part after the vowel.
# usage: python -I tools/voice/phoneme-cut-test.py ../ludimi-literacy  -> docs/voice-tests/phonemes/
import json, os, subprocess, sys, wave
import numpy as np

PACK = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', '..', '..', 'ludimi-literacy'))
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'docs', 'voice-tests', 'phonemes')
SR = 24000
clips = json.load(open(os.path.join(PACK, 'release', 'manifest.json'), encoding='utf-8'))['voice']['clips']

# letter: (word, part, kind)   part: onset | vowel | coda
PLAN = {
  'a': ('cat', 'vowel', 'vowel'), 'b': ('bat', 'onset', 'stop'), 'c': ('cat', 'onset', 'stop'),
  'd': ('dog', 'onset', 'stop'), 'e': ('pet', 'vowel', 'vowel'), 'f': ('fan', 'onset', 'long'),
  'g': ('got', 'onset', 'stop'), 'h': ('hat', 'onset', 'long'), 'i': ('sit', 'vowel', 'vowel'),
  'j': ('jam', 'onset', 'long'), 'k': ('keg', 'onset', 'stop'), 'l': ('lip', 'onset', 'long'),
  'm': ('mat', 'onset', 'long'), 'n': ('net', 'onset', 'long'), 'o': ('hot', 'vowel', 'vowel'),
  'p': ('pot', 'onset', 'stop'), 'q': ('keg', 'onset', 'stop'), 'r': ('red', 'onset', 'long'),
  's': ('sit', 'onset', 'long'), 't': ('tip', 'onset', 'stop'), 'u': ('cut', 'vowel', 'vowel'),
  'v': ('van', 'onset', 'long'), 'w': ('wet', 'onset', 'long'), 'x': ('six', 'coda', 'long'),
  'y': ('yam', 'onset', 'long'), 'z': ('his', 'coda', 'long'),
}
VOICELESS = set('cfhkpst')

def load(word):
  f = os.path.join(PACK, clips[f'The word is... {word}.'])
  raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
  return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

HOP, WIN = int(SR * .005), int(SR * .025)
def frames(x):
  n = max(1, (len(x) - WIN) // HOP)
  return np.stack([x[i * HOP:i * HOP + WIN] for i in range(n)])

def analyse(x):
  F = frames(x)
  rms = np.sqrt((F ** 2).mean(1))
  # Voicing: normalised autocorrelation peak at a pitch lag (80-400 Hz).
  lo, hi = SR // 400, SR // 80
  voiced = np.zeros(len(F), bool)
  for i, f in enumerate(F):
    f = f - f.mean(); e = (f * f).sum()
    if e < 1e-6: continue
    ac = np.correlate(f, f, 'full')[WIN - 1:]
    # Unbiased: compare each lag with the energy of the samples it overlaps.
    tail = np.sqrt(e * np.cumsum((f * f)[::-1])[::-1])
    voiced[i] = (ac[lo:hi] / (tail[lo:hi] + 1e-9)).max() > .5
  # Log spectrum in 24 bands for spectral change.
  S = np.abs(np.fft.rfft(F * np.hanning(WIN), axis=1)) + 1e-9
  edges = np.geomspace(3, S.shape[1] - 1, 25).astype(int)
  B = np.log(np.stack([S[:, a:b + 1].mean(1) for a, b in zip(edges[:-1], edges[1:])], 1))
  return rms, voiced & (rms > rms.max() * .05), B

def speech_span(rms):
  on = np.where(rms > rms.max() * .04)[0]
  return on[0], on[-1]

def runs(mask):
  out, i = [], 0
  while i < len(mask):
    if mask[i]:
      j = i
      while j < len(mask) and mask[j]: j += 1
      out.append((i, j)); i = j
    else: i += 1
  return out

def cut(letter):
  word, part, kind = PLAN[letter]
  x = load(word); rms, voiced, B = analyse(x)
  s, e = speech_span(rms)
  v = max(runs(voiced[s:e + 1]), key=lambda r: r[1] - r[0]); v0, v1 = s + v[0], s + v[1]   # the vowel's voiced run
  flux = np.r_[0, np.sqrt(((B[1:] - B[:-1]) ** 2).sum(1))]
  flux = np.convolve(flux, np.ones(3) / 3, 'same')
  if part == 'onset':
    if word[0] in VOICELESS: b = v0
    else:
      a = s + 6; z = min(s + 50, v1 - 10)
      b = a + int(np.argmax(flux[a:z])) if z > a else v0
    a_, b_ = s, b
  elif part == 'vowel':
    # The vowel runs from where the energy rises (a third of the peak) to the final stop's closure,
    # the first near-silent frame after the peak.
    pk = int(np.argmax(rms)); r = rms / rms.max()
    a_ = int(np.where(r[:pk + 1] >= .35)[0][0])
    b_ = pk + int(np.argmax(r[pk:] < .08)) - 2
  else:
    a = v0 + 10; b = a + int(np.argmax(flux[a:e])) if letter == 'z' else v1
    a_, b_ = (b, e + 4) if letter == 'z' else (v1, e + 6)
  out = {'': (a_, b_)}
  if kind == 'stop': out['-soft'] = (a_, b_ + 9)
  res = {}
  for tag, (a, b) in out.items():
    y = x[max(0, a * HOP - HOP * 2): min(len(x), b * HOP + WIN)].copy()
    fade = int(SR * .008)
    y[:fade] *= np.linspace(0, 1, fade); y[-fade:] *= np.linspace(1, 0, fade)
    res[tag] = y
  return word, res

def save(path, y):
  with wave.open(path, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())

os.makedirs(OUT, exist_ok=True)
rows = []
for letter in sorted(PLAN):
  word, res = cut(letter)
  shutil_src = os.path.join(OUT, f'word-{word}.wav')
  if not os.path.exists(shutil_src): save(shutil_src, load(word))
  for tag, y in res.items():
    save(os.path.join(OUT, f'{letter}{tag}.wav'), y)
  rows.append((letter, word, {t: round(len(y) / SR * 1000) for t, y in res.items()}))
  print(letter, word, rows[-1][2])

cell = lambda src, label: f'<div><audio controls preload="none" src="{src}"></audio><small>{label}</small></div>'
html = ['<!doctype html><meta charset="utf-8"><title>Phoneme cut test</title><style>body{font:16px system-ui;margin:24px;background:#f6f3e8}'
        'table{border-collapse:collapse}td{padding:6px 12px;border-bottom:1px solid #ddd;vertical-align:middle}td:first-child{font-size:32px;font-weight:700;width:48px}'
        'audio{height:32px;width:220px}small{display:block;color:#666}</style><h1>Phoneme cut test, 8 Dec 2026</h1>'
        '<p>Each sound is cut from the pack word on the right (Kokoro af_heart). Stops have a tight cut and a soft cut with a little of the vowel.</p><table>']
for letter, word, ms in rows:
  cells = ''.join(cell(f'{letter}{t}.wav', f'{"soft" if t else "cut"} · {m} ms') for t, m in ms.items())
  html.append(f'<tr><td>{letter}</td><td>{cells}</td><td>{cell(f"word-{word}.wav", "from " + word)}</td></tr>')
html.append('</table>')
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write('\n'.join(html))
print('wrote', os.path.normpath(os.path.join(OUT, 'index.html')))
