// Keeps only the last word of a "The word is... cat." recording (owner, 8 Dec 2026).
// Kokoro says a lone word badly, so the word is spoken at the end of a sentence; the pause after "is..."
// leaves a quiet gap, and the clip starts just before it. A final stop (the t in cat) has its own short
// silence before the burst, so the gap must leave at least 230 ms of word after it.
// cutLastWord(samples, rate) -> { samples, ms, gapMs } or throws when no clean gap is found.
export function cutLastWord(x, sr) {
  const hop = Math.round(sr * 0.005), n = Math.floor(x.length / hop);   // 5 ms frames
  const rms = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < hop; j++) s += x[i * hop + j] ** 2; rms[i] = Math.sqrt(s / hop); }
  let peak = 0; for (const v of rms) if (v > peak) peak = v;
  const thr = peak * 0.04;
  let end = n - 1; while (end > 0 && rms[end] < thr) end--;           // end of speech
  // The pause after "is..." is the longest quiet run in the sentence; a stop inside the word (the k in
  // making, the t in Christmas) makes only a short one. So take the longest run that still leaves at
  // least 200 ms of word after it, the later one on a tie. Only the last 900 ms count: no sight word is
  // longer, and further back lie the gaps between "The", "word" and "is".
  let i = end, gapEnd = -1, gapLen = 0;
  while (i > 0 && end - i <= 180) {
    if (rms[i] < thr) {
      let k = i; while (k > 0 && rms[k] < thr) k--;
      if (i - k >= 3 && end - i >= 40 && i - k > gapLen) { gapEnd = i; gapLen = i - k; }
      i = k;
    } else i--;
  }
  if (gapEnd < 0) throw Error("no quiet gap before the last word");
  const start = Math.max(0, (gapEnd - 2) * hop), stop = Math.min(x.length, (end + 6) * hop);
  const y = Float32Array.from(x.subarray(start, stop)), fade = Math.round(sr * 0.008);
  for (let k = 0; k < fade && k < y.length; k++) { y[k] *= k / fade; y[y.length - 1 - k] *= k / fade; }
  const ms = Math.round(y.length / sr * 1000);
  if (ms < 200 || ms > 1400) throw Error(`cut word is ${ms} ms long`);
  return { samples: y, ms, gapMs: gapLen * 5 };
}
