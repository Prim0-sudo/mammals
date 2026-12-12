// Guided lessons (9 Dec 2026): docs/lessons/LESSON-NN.md are the source. This script turns them into
// src/topics/lessons.js for the lesson player (and later the teacher PDFs), so the app and the plans never disagree.
// usage: node scripts/build-lessons.mjs   (re-run after editing a lesson file; a test checks the output is current)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "docs", "lessons");
const OUT = path.join(ROOT, "src", "topics", "lessons.js");

// Route cells hold small object literals with bare keys, e.g. { mode: "wheel", group: "mammals" }.
const parseRoute = (text, where) => {
  try {
    return Function(`"use strict"; return (${text});`)();
  } catch (e) {
    throw Error(`${where}: cannot read route ${text}`);
  }
};
const routesIn = (cell) => [...cell.matchAll(/`(\{[^`]*\})`/g)].map((m) => m[1]);
const section = (md, heading) => {
  const start = md.indexOf(`\n## ${heading}`);
  if (start < 0) return "";
  const rest = md.slice(start + 4 + heading.length);
  const end = rest.search(/\n## |\n---/);
  return (end < 0 ? rest : rest.slice(0, end)).trim();
};
// A list item may wrap onto indented lines; they join the item (found by Insects, 12 Dec 2026: wrapped aims were cut off).
const bullets = (text) =>
  text.split("\n").reduce((out, l) => {
    if (/^(\d+\.|-) /.test(l)) out.push(l.replace(/^(\d+\.|-) /, "").trim());
    else if (/^\s+\S/.test(l) && out.length) out[out.length - 1] += " " + l.trim();
    return out;
  }, []);

export function parseLesson(md, file) {
  md = md.replace(/\r\n/g, "\n");
  const title = md.match(/^# Lesson (\d+) · Week (\d+), Day (\d+) · (.+)$/m);
  if (!title) throw Error(`${file}: first line must be "# Lesson N · Week W, Day D · Topic"`);
  const [, n, week, day, topic] = title;
  const header = (md.match(/^\*\*Topic lesson:\*\*.*(?:\n(?!\n).*)*/m) || [""])[0].replace(/\n/g, " ");
  const field = (name) => (header.match(new RegExp(`\\*\\*${name}:\\*\\* ([^·]+)`)) || [, ""])[1].trim();
  // Steps table: | Step | Button | Swap |
  const stepsBlock = section(md, "Steps");
  const rows = stepsBlock.split("\n").filter((l) => /^\| \d+ \|/.test(l)).map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
  // Step sections
  const bodies = {};
  for (const m of md.matchAll(/\n## Step (\d+) · ([^\n]+)\n([\s\S]*?)(?=\n## |\n---|$)/g)) bodies[m[1]] = { heading: m[2].trim(), text: m[3].trim() };
  // Route table
  const routeBlock = md.slice(md.indexOf("## For the app"));
  const routeRows = {};
  let extras = [];
  for (const line of routeBlock.split("\n")) {
    const m = line.match(/^\| (\d+|Extras) \| (.+) \|$/);
    if (!m) continue;
    const found = routesIn(m[2]).map((r) => parseRoute(r, `${file} step ${m[1]}`));
    if (m[1] === "Extras") extras = found;
    else routeRows[m[1]] = { open: found[0] || null, swap: /swap:/.test(m[2]) ? found[1] || null : null };
  }
  const steps = rows.map(([num, button, swap]) => {
    const body = bodies[num];
    if (!body) throw Error(`${file}: step ${num} has no "## Step ${num} ·" section`);
    if (!routeRows[num]?.open) throw Error(`${file}: step ${num} has no route`);
    const text = body.text;
    const purpose = (text.match(/^\*\*Purpose:\*\* (.+(?:\n(?!\n).+)*)/m) || [, ""])[1].replace(/\n\s*/g, " ");
    const look = (text.match(/^\*\*Look for:\*\* (.+(?:\n(?!\n).+)*)/m) || [, ""])[1].replace(/\n\s*/g, " ");
    const swapText = (text.match(/^\*\*Swap:\*\* (.+(?:\n(?!\n).+)*)/m) || [, ""])[1].replace(/\n\s*/g, " ");
    // Big question (a banner on the step) and Got it if (a green line on the exit step), owner 11 Dec 2026.
    const bigQuestion = (text.match(/^\*\*Big question:\*\* (.+(?:\n(?!\n).+)*)/m) || [, ""])[1].replace(/\n\s*/g, " ");
    const gotIt = (text.match(/^\*\*Got it if:\*\* (.+(?:\n(?!\n).+)*)/m) || [, ""])[1].replace(/\n\s*/g, " ");
    const teacher = text
      .replace(/^\*\*(Purpose|Look for|Swap|Big question|Got it if):\*\* .+(?:\n(?!\n).+)*/gm, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    return {
      n: Number(num),
      title: button,
      swapTitle: swap === "—" ? "" : swap,
      purpose,
      teacher,
      look,
      swapText,
      ...(bigQuestion && { bigQuestion }),
      ...(gotIt && { gotIt }),
      open: routeRows[num].open,
      swap: routeRows[num].swap,
    };
  });
  return {
    n: Number(n),
    week: Number(week),
    day: Number(day),
    title: topic.trim(),
    topicLesson: field("Topic lesson"),
    newWords: field("New words"),
    sightWords: field("Sight words"),
    objectives: bullets(section(md, "Objectives")),
    preparation: bullets(section(md, "Preparation")),
    keyWords: (section(md, "Key words").split(/\n\s*\n/)[0] || "").replace(/\s*\n\s*/g, " "),
    steps,
    extras,
    checking: section(md, "Checking understanding"),
    support: bullets(section(md, "Support and extend")),
    home: section(md, "Home link"),
  };
}

export function buildLessons() {
  const files = fs.readdirSync(DIR).filter((f) => /^LESSON-\d\d\.md$/.test(f)).sort();
  return files.map((f) => parseLesson(fs.readFileSync(path.join(DIR, f), "utf8"), f));
}

export const render = (lessons) =>
  `// Generated by scripts/build-lessons.mjs from docs/lessons/LESSON-NN.md. Do not edit by hand.\nexport const guidedLessons = ${JSON.stringify(lessons, null, 1)};\n`;

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const lessons = buildLessons();
  fs.writeFileSync(OUT, render(lessons));
  console.log(`Wrote ${lessons.length} lessons, ${lessons.reduce((n, l) => n + l.steps.length, 0)} steps, to src/topics/lessons.js`);
}
