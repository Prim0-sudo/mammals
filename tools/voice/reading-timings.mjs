// Word timings for the Listen & Read highlight (owner list 4 Dec 2026: "reading highlight sync").
// The highlight used to share each clip's whole length out by letter count, so it ran ahead during
// the silence at the start and drifted at every comma. This reads each reading clip with ffmpeg's
// silencedetect, finds where the speech starts and stops and the short gaps between words, shares
// the speech time out by syllables, then snaps each word boundary to the nearest real gap.
// Output: src/audio/reading-timings.js, { sentence: [fraction of the clip where each word ends] }.
// usage: node tools/voice/reading-timings.mjs   (re-run after recording new reading clips)
import fs from "node:fs";
import path from "node:path";
import { narrationLines } from "../../src/topics/narration-lines.js";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..", "..");
const config = JSON.parse(fs.readFileSync(path.join(root, "tools/voice/config.json"), "utf8"));
const ffmpeg = process.env.FFMPEG || config.ffmpeg;
const manifest = JSON.parse(fs.readFileSync(path.join(root, "src/audio/heart-manifest.json"), "utf8"));
const SNAP = 0.12; // seconds: a gap this close to a guessed boundary is taken as the real one

const syllables = (w) => Math.max(1, (w.toLowerCase().replace(/[^a-z]/g, "").replace(/e$/, "").match(/[aeiouy]+/g) || []).length);
const SHORT = new Set(["the", "a", "an", "of", "to", "in", "on", "is", "it", "and", "at", "its"]);
const letters = (w) => w.toLowerCase().replace(/[^a-z]/g, "");
const weight = (w) => (SHORT.has(letters(w)) ? 0.55 : 0.3 + syllables(w) + 0.06 * letters(w).length) + (/[,;:]$/.test(w) ? 0.35 : 0);

import { spawnSync } from "node:child_process";
function detect(file) {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-i", file, "-af", "silencedetect=noise=-30dB:d=0.025", "-f", "null", "-"], { encoding: "utf8" });
  const log = r.stderr || "";
  const dur = log.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const duration = dur ? +dur[1] * 3600 + +dur[2] * 60 + +dur[3] : 0;
  const starts = [...log.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]);
  const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const silences = starts.map((s, i) => [s, ends[i] ?? duration]);
  return { duration, silences };
}

function fractions(text, { duration, silences }) {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 2 || !duration) return null;
  let begin = 0, end = duration;
  const inner = [];
  for (const [s, e] of silences) {
    if (s <= 0.02) begin = e;
    else if (e >= duration - 0.15) end = s;
    else inner.push([s, e]);
  }
  // Each boundary is guessed from the time left, shared by syllables over the words left, then
  // snapped to a real gap near it; a snap never makes a word shorter than 80 ms.
  const ws = words.map(weight);
  const bounds = [];
  let last = begin, from = 0;
  for (let i = 0; i < words.length - 1; i++) {
    const left = ws.slice(i).reduce((a, b) => a + b, 0);
    const guess = last + (end - last) * (ws[i] / left);
    let best = -1, bestD = SNAP;
    for (let g = from; g < inner.length; g++) {
      const mid = (inner[g][0] + inner[g][1]) / 2;
      if (mid < last + 0.08) continue;
      const d = Math.abs(mid - guess);
      if (d < bestD) { best = g; bestD = d; }
    }
    if (best >= 0) { last = inner[best][1]; from = best + 1; }
    else last = guess;
    bounds.push(last);
  }
  bounds.push(duration);
  return bounds.map((t) => Math.round((t / duration) * 1000) / 1000);
}

const out = {};
let snapped = 0;
for (const line of narrationLines()) {
  if (!line.sources.some((s) => s.startsWith("reading:") || s.startsWith("sentence:"))) continue;
  const clip = manifest.clips[line.text];
  if (!clip) continue;
  const f = fractions(line.text, detect(path.join(root, clip)));
  if (f) { out[line.text] = f; snapped++; }
}
const body = `// Made by tools/voice/reading-timings.mjs from the af_heart clips: where each word of a reading\n// sentence ends, as a fraction of its clip. Do not edit by hand.\nexport const readingTimings = ${JSON.stringify(out, null, 0).replace(/\],"/g, '],\n "')};\n`;
fs.writeFileSync(path.join(root, "src/audio/reading-timings.js"), body);
console.log(`${snapped} reading sentences timed`);
