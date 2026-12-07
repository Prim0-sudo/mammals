# Shared literacy pack: plan (7 December 2026)

Status: **built for Mammals, not pushed (8 Dec 2026).** The owner said "start building the literacy pack" (7 Dec). The pack is the local repo E:/Projects/Codex/ludimi-literacy (cfc7878, no GitHub repo yet); Mammals loads it (9255b4f); ludimi-field-guide serves it (branch literacy/shared-pack, 04da868). Insects and Plants are next. HANDOFF.md has the push order.

The question: can the parts that are the same in every Ludimi theme move out of each app into one shared package? Those parts are phonics, the weekly sight words, Word Play, their voice clips, the take-home sheets and the theme-neutral family pictures. Would that make each app smaller?

Short answer: **yes on ludimi.org.** About 2,930 of the files Mammals ships (36%, about 104 MB) are the same in Insects and would sit once in a shared folder. With all 20 themes carrying these sections, the site would hold about **56,000 fewer files and about 2 GB less**. A shared change would then reach every app in one release instead of three hand ports.

All figures below come from the three checkouts on 7 Dec 2026: Mammals c438e62 (+ d331ba4 docs), Insects 3d4023c and Plants 1877264. The ludimi.org figures come from ludimi-field-guide.

---

## 1. What is truly shared, and what is themed

I compared Mammals with Insects and Plants file by file and clip by clip. Line endings and spacing were ignored, and binaries were compared by checksum.

### Shared: identical, or identical once one theme value is passed in

| Part | Mammals files | Size | Insects | Plants |
|---|---|---|---|---|
| Sight word and Word Play voice clips (Kokoro af_heart, named by a hash of their text) | 2,405 | 58.9 MB | same 2,405 file names; byte-identical except a handful (26 of all 2,567 lines the two apps share were re-rendered with the same words) | all 2,405 lines present, 2,233 byte-identical, but under a **different naming scheme** (`assets/audio/<hash>.mp3`, its own key) |
| Phonics recordings (`assets/audio/recorded-phonemes`, `assets/audio/polly`) | 451 (315 + 136) | 38.6 MB | identical | identical (plus 1 extra polly clip) |
| Theme-neutral family and phonics pictures (WebP, for example bin, cab, dish, king, lamp) | 48 | 6.8 MB | identical | 39 of the 48 identical (in `assets/phonics-pictures/`) |
| Sight words data (`src/topics/sight-words.js`, which says "keep this file the same in every app") | 1 | small | identical | identical |
| Word Play data (`src/topics/word-play.js`, 674 lines) | 1 | small | identical | identical |
| Shared screens and helpers: `word-play-view.js`, `foundation-dom.js`, `foundation-scope.js`, `phonics-life.js`, `word-reading.js`, `shared-foundations.js/.json` | ~8 | small | identical | identical, or 4 to 16 lines apart |
| Phonics engine data (`src/audio/*.js`: curated phases, phoneme bank, reviewed cuts and the rest) | 18 | small | identical | identical apart from the manifest file |
| Generic screen lines ("Which words shall we meet?" and the like): listed as theme lines today, but the same text (optional extra, not in the total below) | 162 clips | 2.6 MB | identical | mostly |

**Total that's certainly shared: about 2,930 files and 104 MB per app** (2,405 + 451 + 48 + about 30 code files). Mammals ships about 8,250 files (the tracked files minus the PNGs with WebP twins, which `scripts/build.mjs` already leaves out).

### Nearly shared: one theme value apart

| Part | Mammals files | Size | What differs |
|---|---|---|---|
| Word Play sheets (`assets/printables/word-play/`, 36 weeks + A4/A5 packs) | 38 | 8.4 MB | Only the footer: `APP = 'Mammal Discovery Club'` in `scripts/create-word-play-sheets.py`. They have no pictures. |
| `sight-words-view.js`, `shared-voice-player.js`, `word-practice-view.js` | 3 | small | 2 to 23 lines in Mammals and Insects (Plants has a different `word-practice-view`). The differences are paths and theme words. |
| `word-play-sheets.js`, `sight-sheets.js` (sheet lists) | 2 | small | Only the byte sizes of the PDFs |

### Themed: stays in each app

| Part | Why |
|---|---|
| Sight word sheets (`assets/printables/sight-words/`, 75 PDFs, 42.3 MB) | The family page prints the theme's pictures, and the footer prints the app name |
| `sight-word-pictures.js` (144 family words: 129 phonics pictures, 15 vocabulary pictures in Mammals) | The no-blanks rule picks a theme vocabulary picture first, then a themed phonics picture, then a generic one |
| Themed phonics pictures and sound cards (`assets/topics/<theme>/phonics-pictures` minus the 48 neutral ones; `sound-cards`, 224) | Painted in the theme. Sound cards share names with Insects but no bytes. |
| `sound-pictures.js`, `letter-pictures.js`, `word-sound-plans.js`, `word-order.js`, `sound-mats.js` and the sound mat PDFs | Theme picture choices |
| `phonics-view.js` (26 lines from Insects, 127 from Plants) | It mixes the shared engine with theme pictures and titles. It should be split: the engine goes to the pack, and the picture maps stay. |
| Themed voice lines (word names, meanings, sentences, sorting, quiz, games: 3,462 clips, 73.4 MB in Mammals) | Theme content |
| Branding: app name, colours, skins, Look C styling | The pack takes these as inputs and never hard-codes them |

---

## 2. Where the shared files are served

There's one new GitHub repo, **`ludimi-literacy`**, holding the shared code, data, clips, neutral pictures and sheet builders. It publishes to ludimi.org under one path:

```
/_shared/literacy/
  blobs/audio/<sha256>.mp3        content-addressed, never changes, never deleted while any release lists it
  blobs/pictures/<name>-<hash8>.webp
  v3/                              one folder per release (small: code and lists only)
    manifest.json                  release, voice config, clip map {text: blob path}, picture map, sheet list
    src/…                          sight words, Word Play, phonics engine, shared screens (ES modules)
    sheets/word-play-week-01-a4-v3.pdf …   (only if the footer goes neutral; see owner question 1)
  v2/ …                            the previous release, kept while any app or cached install still uses it
```

Why the two levels:
- The audio and pictures are named by their content, so a new release adds only the clips that changed. A release with 40 new clips adds 40 files, not 2,900. Today's hash names already work this way, so Mammals' and Insects' clips move across with the same names.
- The code and lists sit in a versioned folder, so an app on v2 never sees half of v3. Every file can be cached as immutable (`Cache-Control: public, max-age=31536000, immutable`), which works with the Worker's static assets.

The 25 MiB per-file limit is no problem: the largest PDF pack is a few MB. There are no Worker requests either: `/_shared/*` is static, like `/_games/*`, and must stay out of `run_worker_first`.

---

## 3. How each app loads the pack

Each app gets one small file, `literacy.lock.json`:

```json
{ "major": 3, "release": "v3", "commit": "<ludimi-literacy commit>", "manifestSha256": "…" }
```

It also gets one resolver module, `src/core/literacy-base.js`, which every shared import goes through:

```js
// ludimi.org sets window.LUDIMI_SHARED (game-runtime.js); everywhere else the build has put a copy beside the app.
export const LITERACY = (window.LUDIMI_SHARED?.literacy) || new URL("../../vendor/literacy/", import.meta.url).href;
```

The app then imports the shared screens with `await import(LITERACY + "src/sight-words-view.js")` and passes in its theme:

```js
mountSightWords(root, { familyPictures, sheets: sightSheetsPack, theme: { name: topic.title, skin: "look-c" } });
```

The shared screens are the only place that knows the clip map. `shared-voice-player.js` looks up a line in the app's own `heart-manifest.json` first (themed lines), then in the pack manifest (shared lines). The app's `narration-lines.js` stops listing sight word and Word Play lines, and a test makes sure the two lists never overlap (see section 5).

### On ludimi.org

1. A new file in ludimi-field-guide, `src/data/shared-releases.json`, pins the pack: `[{ "slug": "literacy", "repo": "Prim0-sudo/ludimi-literacy", "commit": "…", "releases": ["v2", "v3"] }]`.
2. `scripts/prepare-game-sources.mjs` checks out that commit too, in `.game-sources/_shared-literacy`, the same way it does for games.
3. A new step, `scripts/package-shared.mjs`, runs after `package-games.mjs`. It copies the blobs and each listed release into `dist/_shared/literacy/`, checks every manifest entry points at a real blob, and adds the pack to `dist/game-builds.json` (`shared: [{slug, releases, files, bytes}]`), so the 100,000-file check counts it once.
4. `package-games.mjs` changes in three places:
   - It skips `vendor/literacy/` inside each game, by adding it to the skip pattern on line 14.
   - It leaves `/_shared/` paths alone. The rewrite on line 22 doesn't touch them already; that just needs a test.
   - It fails the build if a game's `literacy.lock.json` names a release not in `shared-releases.json`.
5. `public/app/game-runtime.js` sets `window.LUDIMI_SHARED = { literacy: "/_shared/literacy/v3/" }` from the game's lock (passed as `data-literacy`, like `data-base`). It also adds `/_shared/` to the paths its `fetch` wrapper leaves alone. Today it only leaves `/_games/` and `/app/`, so `/_shared/…` would wrongly be prefixed with the game base.

### Standalone (local dev, any pages.dev copy, a native wrapper)

**Owner answer 2 (7 Dec): nothing runs standalone today**, so only the dev and check part below is needed. The `dist/vendor/literacy/` build copy should be added only if a native app or offline install ever appears.


- **Dev:** `scripts/serve.mjs` serves `/vendor/literacy/` from the sibling checkout `../ludimi-literacy` (at any commit, so pack work shows up live). With no sibling checkout, it falls back to the copy `npm run build` last put there.
- **Build:** `scripts/build.mjs` copies the release named in the lock, read with `git archive` at the locked commit from `../ludimi-literacy`, into `dist/vendor/literacy/`. It checks `manifestSha256`. So `dist/` still runs on its own exactly as today. Only ludimi.org drops the copy.
- App repos **don't commit** a copy of the pack. Today's clips stay in git history, but the working tree loses them. Git stores files by content, so moving them to the new repo costs nothing extra there.

---

## 4. Offline caching

Today nothing caches a game for offline use:
- The ludimi.org service worker (`scripts/prepare-app.mjs`) says "Online games are streamed on demand" and returns early for `/_games/`.
- `game-runtime.js` turns off each game's own `serviceWorker.register`.
- Mammals has no service worker of its own.

So the pack doesn't break anything offline. It does make offline much cheaper if the owner wants it later:

- **One cache for every theme.** The site's service worker would get a `ludimi-literacy-v3` cache that is cache-first and immutable for `/_shared/literacy/v3/*`, plus `ludimi-literacy-blobs` for `/_shared/literacy/blobs/*`. A family with 5 themes downloads the 104 MB of literacy once, not 5 times (520 MB). That matters on iPads, where Safari limits storage per site.
- **Fill the cache on request, not on install.** A "Save for offline" action (later) fetches the manifest and then its blobs, as the existing `ART` cache does, with a progress count. Install shouldn't pull 104 MB.
- **Clean-up:** on `activate`, delete `ludimi-literacy-v*` caches that aren't in the site's current `shared-releases.json`. For blobs, keep any that are still listed in a kept release's manifest.
- **Standalone:** a native wrapper or a pages.dev copy has `vendor/literacy/` inside the app, so it's offline when the app is.
- `tools/test-app-offline.mjs` gets a case for this: with the network off, a saved theme plays a sight word clip from the shared cache.

---

## 5. Tests

**In `ludimi-literacy`** (the existing tests move here and become the one source of truth):
- `sight-words.test.js`, `word-play.test.js` and the shared half of `narration.test.js`, moved from Mammals.
- Pack integrity:
  - Every manifest line has a blob, and the blob's sha256 matches its name.
  - Every blob is listed by at least one kept release (no orphans).
  - Each release's file count and size stay within a set budget.
- A theme lint: no theme words appear in shared code, data or sheets. For example, it fails on "Mammal", "Insect", "Plant" or "Discovery Club" outside test fixtures.
- Voice config lock: one Kokoro config (`af_heart`, q8, speed 1, 64k). A clip whose key was made with another config fails.
- Sheet builder: builds the Word Play pack from the data and checks page counts. With a theme passed in, it makes the themed sight sheets (see section 6).

**In each app:**
- Lock check: `literacy.lock.json` points at a release that exists, and its `manifestSha256` matches.
- No overlap: no line in the app's `narration-lines.js` is also in the pack manifest, and every line the app says is in one of the two manifests.
- Pictures: every family word has an app picture or a neutral pack picture. This is the no-blanks rule, now checked across both.
- Browser smoke test (`tests/browser.html`): opens Weekly sight words and Word Play once with `vendor/literacy/` and once with `window.LUDIMI_SHARED` set to a local `/_shared/` copy. Each run plays one clip and opens one sheet.

**In ludimi-field-guide:**
- `check:build`: `/_shared/literacy/<release>/manifest.json` exists for every release listed; no game package contains `vendor/literacy/`; every game's lock is satisfied.
- `verify-production.mjs`: fetch one manifest, one blob and one sheet from `https://ludimi.org/_shared/literacy/…`, check they're served as immutable, and check that `/mammals/` plays a shared clip.
- `test-app-bridge.mjs` / runtime test: `fetch('/_shared/…')` from inside a game isn't rewritten to `/_games/<game>/_shared/…`.

---

## 6. How a shared update reaches every app

1. The change is made once, in `ludimi-literacy`. For example: a new week, a fixed clip, a new neutral picture. Its tests run, and it's tagged as a release (`v3` → `v4` within the same major for anything an app doesn't have to change for).
2. **ludimi.org takes it, with no app commits.** The auto-release (`tools/auto-release/auto-release.mjs`, on GitHub Actions) already compares each game's pin with its GitHub main. It gets a sixth step: compare `shared-releases.json` with `ludimi-literacy` main the same way.
   - If the pack moved, it adds the new release, keeps the previous one, rebuilds, runs the checks and deploys.
   - Each game's lock names a **major** (`"major": 3`). The site points every game on major 3 at the newest v3.x, so one run updates all 20 themes.
   - `holds.json` can hold the pack the same way it holds a game.
3. **Breaking changes** (a new major, say a changed view API) need an app commit: bump the lock and update the call. That's done with `tools/bump-literacy.mjs` from `ludimi-literacy`. It opens a commit in each app checkout and pushes nothing by itself. The old major stays served until the last app has moved.
4. **Themed outputs** are still built per app, from the pack's builder and the app's own pictures. This covers the sight word sheets (theme pictures on the family page). After a pack update, `npm run sheets` in each app rebuilds them. The pack lists which outputs need this, and the app's lock check warns when they're older than the pack release.
5. The port notes for these sections end. Today's rule that every Mammals fix also goes to Insects and Plants (owner, 5 Dec) still applies to themed parts. Shared parts are fixed once in the pack.

**Rollback:** pin `shared-releases.json` back to the previous commit. Old releases and their blobs are still served, so a game on v3 keeps working while v4 is pulled.

---

## 7. Migration order

Start after all themes are finished and debloated (owner, 7 Dec). Mammals goes first, as it does now.

| Step | What | Done when |
|---|---|---|
| 0 | **Line up the three apps first, in their own repos.** Bring Plants onto Mammals' voice key and paths (`assets/audio/heart/<key>.mp3` and `heart-manifest.json`; today it uses `narration-manifest.json` with another key). Settle the 2 to 23 lines of drift in `sight-words-view.js`, `shared-voice-player.js` and `word-practice-view.js`. Split `phonics-view.js` into engine and picture maps. | The shared files are byte-identical in all three apps, with a checksum list to prove it |
| 1 | **Create `ludimi-literacy`** from Mammals' copies: data, views, the phonics engine, the 2,405 + 451 clips (and the 162 generic screen lines), the 48 neutral pictures, the sheet builders with a theme input, and the tests. Add a GitHub repo and add it to the auto-release token's access. | Its tests pass, and it builds the Word Play pack byte-identical to today's except for the footer |
| 2 | **Site support, unused:** `shared-releases.json`, `package-shared.mjs`, the `package-games.mjs` skip, `game-runtime.js` (`LUDIMI_SHARED` and leaving `/_shared/` alone), checks and `verify-production`. Deploy by hand with the owner's yes. | `/_shared/literacy/v1/` is live on ludimi.org and no game uses it yet |
| 3 | **Switch Mammals:** add the lock, the resolver and the dual-manifest voice player; remove the moved files; build with the vendored copy. Check on ludimi.org (desktop and phone), standalone `dist/`, and with the offline test. | Mammals' package drops by about 2,930 files and the sight words and Word Play behave the same |
| 4 | **Switch Insects, then Plants** (the same change; step 0 makes it mechanical) | All three are on the pack, and their port notes for these sections close |
| 5 | **The other 17 themes** get Weekly sight words, Word Play and phonics by adding the lock, a family picture map and the menu tiles. No clip, sheet or data copying. | Each new theme adds only its themed pictures and sight sheets |
| 6 | **Tidy up:** remove the old per-app sight word and Word Play tooling (voice batches for shared lines, the Word Play sheet script), point the master blueprint at the pack, and record the pack in `AGENTS.md`. | One place to change shared literacy |

Steps 0 and 1 can run while other themes are still being built. Step 3 waits for Mammals' debloat run and final blueprint.

---

## 8. Savings

### Per app (on ludimi.org)

| | Files | Size |
|---|---|---|
| Certainly shared (voice 2,405 + phonics 451 + neutral pictures 48 + code ~30) | **≈ 2,930** | **≈ 104 MB** |
| + generic screen lines, if moved too | + 162 | + 2.6 MB |
| + Word Play sheets, if the footer goes neutral (owner question 1) | + 38 | + 8.4 MB |
| + sight word sheets, only if the family page uses neutral pictures (owner question 1b) | + 75 | + 42.3 MB |
| Mammals ships today | ≈ 8,250 | — |
| **Mammals after** | **≈ 5,320 (−36%)** | **−104 MB** (−113 MB with the Word Play sheets) |

The app repos get smaller too: they no longer hold the shared files, and with no standalone copy (owner answer 2) `dist/` doesn't need its own copy. Local `npm start` reads the sibling `../ludimi-literacy` checkout. What gets smaller is everything ludimi.org builds, uploads and counts, and the work of keeping 20 copies the same.

### Whole site (ludimi.org, 100,000-file limit on Workers Paid)

| | Files | Shared-section size |
|---|---|---|
| Today (3 themes carry it, ≈ 26,800 files in all) | 3 × ≈ 2,930 ≈ 8,800 | ≈ 312 MB |
| Today, with the pack | ≈ 20,900 in all (one copy) | ≈ 104 MB |
| **All 20 themes, no pack** | ≈ 26,800 + 17 × 2,930 ≈ **76,600** (77% of the limit, before any other growth) | ≈ 2.08 GB |
| **All 20 themes, with the pack** | ≈ **20,900** + a few hundred per pack release | ≈ 104 MB + changed clips |
| **Saving at 20 themes** | **≈ 55,700 files (19 copies)** | **≈ 2 GB per full build and deploy** |

The 26 Mammals/Insects clips and 172 Plants clips that were re-rendered with the same words would collapse to one copy each. Kokoro isn't bit-for-bit repeatable, so the pack keeps Mammals' copies.

---

## 9. Owner questions

**Owner answers, 7 Dec 2026:**
1. **Yes:** the Word Play sheets get a neutral "Ludimi" footer and are shared (38 PDFs, 8.4 MB per app). The sight word sheets keep the theme pictures and stay per app.
2. **No standalone copy** (Mammals session, 7 Dec): mammals-weekly-game.pages.dev returns a 301 to ludimi.org/mammals/. There's no native app, no school install and no service worker. The planned Amazon/TPT/Etsy sales are books and printables, not the app. So the pack is needed locally only for `npm start` and the checks, and `dist/` doesn't need its own copy (section 3).
3. **Yes:** a shared fix goes live in every theme in one auto-release. The site pins the pack and each app names a major.
4. **Offline:** the owner didn't know games aren't cached offline and wants it fixed. Passed to the Mammals session to fix. Section 4 says how the pack fits in once offline caching exists.

The original questions:


1. **Sheet footers.** Can the Word Play sheets say "Ludimi · Word Play" instead of the app name? Then the 38 PDFs are shared too. **1b:** the sight word sheets also print the theme's family pictures, so they stay per app unless the take-home family page uses the neutral pictures. Recommendation: keep theme pictures on the sight sheets, and share Word Play.
2. **Standalone copies.** Does any copy outside ludimi.org still need to run on its own, such as a native app or a pages.dev copy? If not, `dist/vendor/literacy/` is only needed for local checks. The pages.dev addresses are already redirects.
3. **How updates go live.** Should a shared fix go live in all 20 themes in one auto-release (recommended: the site pins the pack and apps name a major)? Or should each app opt in with its own lock bump?
4. **Offline play.** Games aren't cached for offline use on ludimi.org today. If offline is wanted later, the pack should be the first thing cached: one download of about 104 MB serves every theme. Should a "Save for offline" option go on the list?

---

## Side findings (for the debloat runs, not part of this plan)

- `assets/topics/mammals/phonics-pictures` holds 155 PNG twins (129 MB) next to 155 WebPs (22 MB). `scripts/build.mjs` already keeps the PNGs out of the build, but they're still in git and in every checkout. Only the printable scripts read them.
- `sight-sheets.js` and `word-play-sheets.js` differ between apps only by PDF byte counts. The pack can work out sizes at build time, which removes that diff.
- The ludimi-field-guide `dist/game-builds.json` on disk is from an older build (19,133 files; Mammals 5,542). The 26,800 figure is the live one.
