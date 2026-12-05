# 🥝 Kiwi Coder: My AI + Python Coding Adventure

## 🌐 Website: https://cp2phi.github.io/kiwi-coder/

👆 Click this first! The lessons, games, homework, Gallery, Python cheat sheet and notebook are all on the website.

---

## 🧒 For the young coder

| I want to… | Go to |
|---|---|
| See this week's lesson / read ahead | Website home → ⭐ This week |
| Practise by playing | 🎮 Games (10 games: 7 classic games with 9 levels each + 3 new space games with 6 levels each; earn a badge for each level) |
| Hand in homework | On the homework playground, click **📤 Save to Gallery** and name the file `weekNN-homework` |
| See my work | 🎨 Gallery (refresh after saving and it shows up) |
| Remember how to write a command | 📖 Python cheat sheet |
| Write notes | Edit [`notebook.md`](notebook.md) |
| Change my profile card | Edit [`_data/me.yml`](_data/me.yml) |
| Read my teacher's feedback | [`feedback.md`](feedback.md) |
| My big project page | [`my-project/index.md`](my-project/index.md) (lessons 10–12) |

After editing any file, click the green **Commit changes** button to save. The website updates 1–2 minutes later (you can watch the progress under **Actions**). The Gallery doesn't need to wait: it reads straight from GitHub.

---

## 👩‍🏫 For the teacher: about this repo

### The 12 lessons at a glance

| # | Topic | Core Python | Take-home project | Game |
|---|---|---|---|---|
| 1 | 🐢 First taste of AI + turtle drawing | print, turtle, code runs in order | A house | Turtle Maze |
| 2 | 💬 A program that chats | Variables, input(), f-strings, int() | A chatbot | Secret Code |
| 3 | 🌀 The magic of repeating | for, range(), indentation | Rainbow spiral / kaleidoscope | Gem Robot |
| 4 | 🎲 Guess the number | if/elif/else, comparisons, random, break, % remainder, nested if; the 4 steps | Guess the number + rocket launch control | Bug Hospital |
| 5 | 🎰 Random generators | Lists, indexes (incl. negative), append, len, random.choice, in / remove / pop | Story maker / te reo Māori quiz / space mission generator | Copy the Pattern |
| 6 | 🧠 Thinking machines | while, booleans, and/or/not, flag variables; rules vs learning from data | Animal guesser + X / O mini AI + Teachable Machine cats vs dogs (80 minutes) | Mind Reader |
| 7 | 📦 Packing code into functions | def, parameters, return, default values, functions calling functions | Rocket town + launch control | Gem Robot |
| 8 | ✊ Mini project: Rock Paper Scissors | Putting it all together + string methods; write the tests first | Best-of-N + a computer opponent that learns | Bug Hospital |
| 9 | 🕵️ Being a smart AI user | Dictionaries, in, .get(), .items(), counting with a dict | AI detective + planet database + translator | Secret Code |
| 10 | 🗺️ Planning: choose a space mission | Reading code, pure functions + assert tests, plan → build → test → fix → ship | Mission plan + skeleton (pick one: Bring the Booster Home / Asteroid Dodger / Mission Control) | Fruit Catcher |
| 11 | 🛠️ Build week: making my space mission | Debugging techniques, keyboard events onkey/ontimer, speed and gravity | Space mission v1 | Fruit Catcher |
| 12 | 🏆 Launch day: show it + go live | GO/NO-GO checks, GitHub Pages deployment, looking back | A live mission page + certificate | Mind Reader |

Lessons 1–3 are fairly easy; lessons 4–9 have been made 20–50% harder, and lessons 10–12 are a space-themed project. Lessons 1–4 are "I do, you watch", 5–8 are "we do it together", and 9–12 are "you do, I watch". The full design is on the website under **Lesson map → Overview**.

### First-time setup

1. **Turn on GitHub Pages**: Settings → Pages → Source: **Deploy from a branch** → Branch: **main** / **(root)** → Save.
2. Wait for "pages build and deployment" under Actions to turn green, then open the URL above.
3. **Accounts and age**: GitHub and OpenAI (Codex) both require users to be at least 13. If the child is under 13, use a parent's account with a parent present. Once they turn 13, you can give them their own account and add them as a collaborator under Settings → Collaborators.

### File layout

```
_config.yml              Site settings; change current_lesson each week
_data/me.yml             The child's profile card (shown on the home page)
_data/lessons.yml        Metadata for the 12 lessons (title, concepts, project, page tabs, homework file name)
_data/games.yml          Game list
_data/cheatsheet/NN.yml  New commands from each lesson → merged into the Python cheat sheet
lessons/NN/              Each lesson: index (today's tasks), learn, homework, teacher (teacher's notes), code/ (starter code)
games/<id>/              Game page + hidden level code (setup / check / target)
my-work/                 The child's work and homework (.py files appear in the Gallery automatically)
my-project/              The child's big project page (goes live in lesson 12)
notebook.md              Engineer's notebook (written by the child)
feedback.md              Teacher feedback (written by the teacher; a template for all 12 lessons is ready)
playground.md            Free playground
cheatsheet.md            Python cheat sheet
ai-rules.md              AI buddy rules + the 4 steps for when you're stuck
assets/                  Styles and scripts (playground.js = the in-browser Python playground engine)
docs/AUTHORING.md        Authoring guide (read before writing a new lesson or game)
tools/                   Automated checks: run all sample code, build the site, find broken links
```

### Weekly routine

**Before the lesson**
1. In `_config.yml`, set `current_lesson` to this lesson's number (the home page's "This week" and game unlocking both use it).
2. Open the lesson's **👩‍🏫 Teacher's Notes** tab and work through the prep checklist.

**After the lesson**
1. The child saves their homework as `my-work/weekNN-homework.py`; the homework page shows "✅ Homework handed in!" live.
2. Write feedback under the matching lesson in `feedback.md`.

### What the playground can do

- Runs Python in the browser ([Skulpt](https://skulpt.org)), with support for `turtle`, `random`, `math`, `time`, `input()` (an on-page input box), f-strings, lists, dictionaries, functions, while, assert, and `onkey` / `ontimer` keyboard games.
- Translates errors into kid-friendly language and marks the line number; one click copies an "ask the AI for a hint" message.
- Game levels: hidden setup / check code, expected-output comparison, target-pattern similarity, level badges.
- `📤 Save to Gallery` opens GitHub's new-file page directly; the Gallery reads from GitHub live and can generate thumbnails.

Components and attributes for writing new pages are documented in [docs/AUTHORING.md](docs/AUTHORING.md).

### Automated checks (run after editing lesson content)

```bash
cd tools && npm i && cd ..       # first time only
node tools/check-code.js         # run every .py (lessons, games, work) with the in-browser Python
tools/build.sh                   # build the site with Docker (same environment as GitHub Pages)
node tools/check-links.js        # check for broken links
node tools/serve.js              # local preview at http://localhost:4000/kiwi-coder/
```

### Chinese / English

The **EN / 中文** button in the top-right corner switches the whole site's language (the browser remembers the choice). When writing new content:

- Inline text: `<span class="zh">中文</span><span class="en">English</span>`
- Whole paragraphs: `<p class="zh">…</p><p class="en">…</p>`
- Add `title_en: English title` to the page front matter
- Playgrounds take `data-title-en="English title"`; input box placeholders use `data-ph-zh="…" data-ph-en="…"`
- Files the child edits themselves (notebook, feedback) are written as "中文 / English" directly, without tags
