# Guided lessons: the frame (draft, 9 December 2026)

Owner's idea (9 Dec): Explore splits into two doors, **Lessons** and **Library**. Library is today's menu. Lessons holds
20 planned one-hour lessons (4 weeks x 5 days). Each lesson is a list of steps; every step has a button that opens that
exact screen. While a step is open, a bar at the bottom shows "Lesson 3 · Step 2 of 9" with **Back to lesson** and
**Next step**. The same data builds the teacher PDF, so the app and the PDF never disagree.

## The hour (owner, 9 Dec: our lessons really are 60 minutes, cut up by songs)

| Min | Block | What happens |
| --- | --- | --- |
| 0–2 | Hello song | Same three Hello songs rotate (to be written; see Songs below). |
| 2–8 | Warm-up | Recap the last lesson: flashcards, picture talk or a quick Knowledge question. |
| 8–20 | Teach | The new idea: a slide deck, a narrated lesson or a Meet the Words group. |
| 20–24 | Song break 1 | A theme (mammal) song, standing up and moving. |
| 24–38 | Explore and play | A game, sort or Knowledge and Safety round using this lesson's words. |
| 38–42 | Song break 2 | A second theme song (ABC songs are too young for ages 3–6, owner 9 Dec). |
| 42–54 | Phonics and sight words | That week's sight words or word family, then a worksheet. |
| 54–58 | Wrap-up | Say-together sentence, "what did we learn?", praise. |
| 58–60 | Goodbye song | Three Goodbye songs rotate. |

Every step is marked **core** or **extra**. Core steps fill the hour; an extra is a swap or a spare if a class is quick.

## A step

| Field | Meaning |
| --- | --- |
| `n` | Step number in the lesson. |
| `minutes` | Planned time. |
| `type` | `core` or `extra`. |
| `title` | What the teacher sees on the button, e.g. "Slides: What is a mammal?". |
| `teacher` | One to three plain lines: what to do and say, and the question to ask. |
| `open` | Where the button goes (a route the app understands; see below). Songs with no recording yet open the Songs tab. |
| `print` | Any sheet to print before class (id from the inventory). |

## Routes a step can open

The engine already has a way into each place, so a route is small data, not new screens:

- `{ deck: "intro", slide: 0 }` — Media > Presentation at that deck and slide.
- `{ video: "<id>" }` — Media > Videos at that video.
- `{ words: "<group id>" }` — Meet the Words for one group.
- `{ game: "<id>", scope: { lesson: "<lesson id>" } }` — a game, limited to that lesson's words (the Teacher scope that already exists).
- `{ knowledge: "<group id>" }` — Knowledge and Safety for one group.
- `{ phonics: "<section>", week: n }` — a Phonics and Sight Words section (and week).
- `{ arts: "<section>", item: "<id>" }` — an Arts and Sheets sheet to print.
- `{ song: "<id>" }` — Media > Songs.

A test opens every route in all 20 lessons and fails if any screen, clip or sheet is missing.

## The 20 lessons (outline to fill)

Six topic lessons already exist in the app (src/topics/curriculum.js). Over four weeks:

| Week | Days | Topic |
| --- | --- | --- |
| 1 | 1–4 | 1. What is a mammal? (Day 1 opens with Start here) |
| 1–2 | 5–8 | 2. Mothers and young |
| 2–3 | 9–12 | 3. Homes and habitats |
| 3 | 13–15 | 4. Moving and staying safe |
| 4 | 16–17 | 5. Mammal or not? (the look-alike decks) |
| 4 | 18–19 | 6. Be an animal watcher |
| 4 | 20 | Celebration: favourite games, a show-what-you-know quiz, certificate |

Sight words follow the pack's weeks in order, one week of words per app week.

## The teacher PDF (one per lesson, A4)

Title, week and day; objectives (2–3, plain); what to prepare and print; the step table (time, core/extra, what to do,
where in the app); words for today; a quick check (how you know they got it); help and stretch (one line each); a link
home (one thing to say or do at home).

## Not now (owner, 9 Dec: later)

- **Songs.** At least 3 Hello and 3 Goodbye songs, plus phonics, ABC and theme songs. The owner will share the three
  Hello songs the school uses as style references; ours are new songs in the same feel (new words and tunes, not copies).
  Until they exist, song steps open the Songs tab.
- **Review decks.** Optional review slide decks a teacher can use when a class needs it. Supplementary only: not a
  lesson in the 20.
- **CVC and CVCC worksheets** in a style the owner will show.
