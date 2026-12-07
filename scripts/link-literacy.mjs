// Links the shared literacy pack into vendor/literacy/ for npm start, npm test and npm run check:
//   vendor/literacy/v1     -> <ludimi-literacy>/release
//   vendor/literacy/assets -> <ludimi-literacy>/assets
// The pack is found at LUDIMI_LITERACY, or as a ludimi-literacy folder beside this repo or beside any
// folder above it (so a worktree under .claude/worktrees finds it too). vendor/ is not committed and
// not built into dist: ludimi.org serves the pack itself at /_shared/literacy/ (owner, 7 Dec 2026).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lock = JSON.parse(fs.readFileSync(path.join(root, "literacy.lock.json"), "utf8"));

function findPack() {
  if (process.env.LUDIMI_LITERACY) return path.resolve(process.env.LUDIMI_LITERACY);
  for (let dir = root; ; dir = path.dirname(dir)) {
    const candidate = path.join(path.dirname(dir), "ludimi-literacy");
    if (fs.existsSync(path.join(candidate, "literacy.json"))) return candidate;
    if (path.dirname(dir) === dir) return null;
  }
}
const pack = findPack();
if (!pack) throw Error("The shared literacy pack was not found. Clone ludimi-literacy beside this repo, or set LUDIMI_LITERACY to its folder.");
const info = JSON.parse(fs.readFileSync(path.join(pack, "literacy.json"), "utf8"));
if (info.major !== lock.major) throw Error(`literacy.lock.json wants major ${lock.major}; ${pack} is major ${info.major}`);

const vendor = path.join(root, "vendor", "literacy");
fs.mkdirSync(vendor, { recursive: true });
for (const [name, target] of [[lock.release, path.join(pack, "release")], ["assets", path.join(pack, "assets")]]) {
  const link = path.join(vendor, name);
  let current = null;
  try { current = fs.realpathSync(link); } catch {}
  if (current && path.resolve(current) === path.resolve(fs.realpathSync(target))) continue;
  const stat = fs.lstatSync(link, { throwIfNoEntry: false });
  if (stat && !stat.isSymbolicLink()) throw Error(`${link} is a real folder, not a link; remove it and run again`);
  if (stat) fs.unlinkSync(link);
  fs.symlinkSync(target, link, "junction");
}
console.log(`Shared literacy ${lock.release} (major ${info.major}, pack ${info.release}) linked from ${pack}`);
