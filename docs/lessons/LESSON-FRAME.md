# Guided lessons: the frame (draft, 9 December 2026)

Owner's idea (9 Dec): Explore splits into two doors, **Lessons** and **Library**. Library is today's menu. Lessons holds
20 planned lessons of about an hour (4 weeks x 5 days). Each lesson is a list of steps; every step has a button that opens that
exact screen. While a step is open, a bar at the bottom shows "Lesson 3 · Step 2 of 9" with **Back to lesson** and
**Next step**. The same data builds the teacher PDF, so the app and the PDF never disagree.

## The lesson shape (owner, 9 Dec)

A lesson is a class session of about an hour, cut up by songs. **No times are written in the plans:** depending on the
class, a teacher may finish ten steps or three. Whatever is not reached carries over to the start of the next lesson
(after the Hello song), and a quicker day catches up. The app remembers the step a class reached.

| Order | Block | What happens |
| --- | --- | --- |
| 1 | Hello song | Three Hello songs rotate (to be written; see Songs below). |
| 2 | Warm-up and recall | Knowledge & Safety on the words the last lesson taught (see the rule below), or picture talk. |
| 3 | Teach | The new idea: a slide deck or a narrated lesson. |
| 4 | Song break | A theme (mammal) song, standing up and moving. |
| 5 | New words | Meet the Words for this lesson's group, about ten to twelve words. |
| 6 | Play | A game, sort or activity using the new idea. |
| 7 | Song break | A second theme song (no ABC songs: too young for ages 3–6, owner 9 Dec). |
| 8 | Phonics and sight words | That week's sight words and word family; take-home sheet. |
| 9 | Wrap-up | Remember the big idea, partner talk, exit question. |
| 10 | Goodbye song | Three Goodbye songs rotate. |

The order can bend to the topic, but songs keep cutting it up and every lesson ends with a wrap-up and the Goodbye song.

## Rules for every lesson

1. **Teach, then recall the next day (owner, 9 Dec).** Each lesson teaches about ten to twelve new words in Meet the
   Words. The next lesson's warm-up is Knowledge & Safety on that same group, about six to eight questions as a class
   vote. The last lesson of each topic ends with a short Knowledge round on that topic.
2. **Big groups run over several lessons.** Meet the Words and Knowledge & Safety remember where a class stopped, so
   a group of 32 words is taught across three lessons without repeats. Say in the step where to stop.
3. **Every step has a swap** that does the same job in a different way.
4. **Written like a teacher's plan:** purpose, numbered steps, the questions to ask, leading questions when children
   get stuck, what to look for. No age notes.
5. **Only use what is in INVENTORY.md.** Name screens exactly as the app does.

## A step

| Field | Meaning |
| --- | --- |
| `n` | Step number in the lesson. |
| `title` | What the teacher sees on the button, e.g. "Slides: Start here". |
| `purpose` | One line: why this step is here. |
| `teacher` | The numbered instructions, questions and leading questions (the PDF text). |
| `look` | What to look for. |
| `open` | Where the button goes (a route the app understands; see below). Songs with no recording yet open the Songs tab. |
| `swap` | The swap's title and route. |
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

Title, week and day; objectives (2–3, plain); what to prepare and print; the step table (step, what to do, swap,
where in the app); words for today; a quick check (how you know they got it); help and stretch (one line each); a link
home (one thing to say or do at home).

## Not now (owner, 9 Dec: later)

- **Songs.** At least 3 Hello and 3 Goodbye songs, plus phonics, ABC and theme songs. The owner will share the three
  Hello songs the school uses as style references; ours are new songs in the same feel (new words and tunes, not copies).
  Until they exist, song steps open the Songs tab.
- **Review decks.** Optional review slide decks a teacher can use when a class needs it. Supplementary only: not a
  lesson in the 20.
- **CVC and CVCC worksheets** in a style the owner will show.
