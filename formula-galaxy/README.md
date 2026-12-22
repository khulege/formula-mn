# Мэдлэгийн галактик

A study game for children aged 4–9 (Mongolian and English). It is a plain website: HTML + JavaScript, no installs, no build step.

## Open it in VS Code

1. Unzip the folder and open VS Code: **File → Open Folder… → `formula-galaxy`**.
2. Install the **Live Server** extension (Extensions icon on the left → search "Live Server" → Install).
3. Right-click `index.html` → **Open with Live Server**. The game opens in your browser and reloads by itself every time you save a file.

## What each file does

| File | What it is |
|---|---|
| `index.html` | The game itself: login, age choice, subject menu, planets, stars, ranks, rewards. You rarely need to change it. |
| `subjects/english.js` | English grammar (7–9) |
| `subjects/math.js` | Математик (7–9) |
| `subjects/iq.js` | Оюуны сорил with the dinosaur theme (7–9) |
| `subjects/mongol.js` | Монгол хэл, the 50 words (7–9). **Edit `WORDS` at the top to change the word list.** |
| `subjects/times.js` | Үржүүлэх хүснэгт with the monster theme (7–9) |
| `subjects/mathwords.js` | Maths words, Cambridge-style (7–9) |
| `subjects/prep.js` | Сургуульд бэлтгэл (4–6) |
| `subjects/kids.js` | Four preschool subjects: animals, seasons, English for little ones, memory (4–6) |
| `subjects/creatures.js` | The 30 creatures children collect in each subject (load it after the subjects) |
| `subjects/_template.js` | A blank example for making a new subject (not loaded) |

## Common changes

- **Change a word list or question:** open the subject file, edit the list (e.g. `WORDS`, `BANK`, `ANALOGY`), save.
- **Add a new subject:** copy `subjects/_template.js` to e.g. `subjects/science.js`, fill it in, then add one line in `index.html` next to the others:
  `<script src="subjects/science.js"></script>`
- **Choose the age group:** in the subject, `ages:["pre"]` = 4–6, no `ages` = 7–9.
- **Remove a subject:** delete its `<script src=…>` line in `index.html`.

Keep each subject's `id` the same forever, because children's saved progress is stored under it.

## Put it online (Netlify)

- **By hand:** app.netlify.com → project **formula-galaxy** → **Deploys** → drag the whole `formula-galaxy` folder in (the folder, not single files).
- **Automatically:** put this folder in a GitHub repository, then in Netlify use **Project configuration → Build & deploy → Link repository**. Every change you push goes live in a minute or two. No build command, publish directory: `/` (the folder root).

## Where progress is saved

On each device, in the browser (localStorage). If a player gets a **secret code** (☁️ button under the subjects), the name, avatar, age group and progress are also saved online, and the same code opens them on any other device.

- `sync-merge.js`: the rules for combining progress from two devices (used by the game and the server).
- `../netlify/functions/galaxy.mjs`: the server part. Data is kept in the Netlify Blobs store `galaxy-progress`, one entry per code.
- Online saving only works on the Netlify site, not in Live Server.
- A parent can delete the online copy from the same ☁️ screen.
