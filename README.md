# Awen (Option A)

Practice real service conversations in English, with an AI partner that gives feedback and remembers what you learned.

Final project for 05-318/518 Human-AI Interaction, Fall 2026. Team: Urmi Dutta, Kelly Ke, Iris Liu.

| | |
| --- | --- |
| Live app | https://awen-production-c7b7.up.railway.app |
| Demo video (unlisted) | **TODO: paste the unlisted YouTube link** |
| Code | https://github.com/urmid-dev/awen |
| Paper | Submitted on Canvas as a separate PDF |

## What is where

| Path | What it is |
| --- | --- |
| `server/index.js` | Web server and API: sign-up, missions, conversation turns, end-of-mission reports, notebook, progress, speech transcription |
| `server/coach.js` | All AI prompts (character, live tips, hints, end-of-mission report) and the checks that every AI reply has the expected fields |
| `server/groq.js` | Calls to the Groq API: chat model in JSON mode, backup model on rate limit, Whisper speech-to-text |
| `server/missions.js` | The 15 missions and 5 paths, written as data (characters, task checklists, menu and sign boards) |
| `server/db.js` | SQLite database schema: users, sessions, attempts, notebook |
| `public/index.html` | Page shell |
| `public/app.js` | The whole client: screens, audio recording, spoken replies, hints, feedback, notebook, progress |
| `public/art.js` | All illustrations, drawn as SVG |
| `public/styles.css` | Design tokens and components |
| `data/` | Empty. The SQLite database is created here on first run. Not included (see Data below). |
| `.env.example` | Template for settings and the Groq API key |
| `.vscode/launch.json` | Two run setups for VS Code: normal, and mock mode with no API key |
| `package.json` | Dependencies (Express only) and the `start` and `dev` scripts |

## What Awen does

- **Missions.** 15 short missions in 5 paths: Ordering food, Shopping, Asking directions, Hotel check-in, Chatting with a friend (3 each). Each mission has a character, a place, and a task checklist.
- **Three levels.** Beginner gets hints, live tips and a transcript. Intermediate gets the transcript only. Advanced is just the learner and the character.
- **Hints on demand.** Hints appear only when the learner taps Hint (or seems stuck), in three steps that end with the full sentence.
- **Feedback with reasons.** After each line, a short "say it more naturally" tip. After the mission, a line-by-line review that quotes the learner, gives a better version, a category and a reason, and lets them try the better sentence.
- **Notebook.** Useful phrases and things to practice are saved, and the next mission brings them back.
- **Progress.** Day streak, missions done, and minutes practiced today, on the home screen.

## How each turn in a conversation works

1. The browser records the learner, up to 30 seconds.
2. Whisper (`whisper-large-v3-turbo` on Groq) turns the speech into text, prompted with the scene's vocabulary such as menu items.
3. The chat model (`openai/gpt-oss-120b` on Groq, JSON mode) replies as the character and returns the checklist, three hints and a tip. If it hits its rate limit, the server switches to `openai/gpt-oss-20b`.
4. The server checks the reply has every expected field, saves the turn, and the character speaks the reply with the browser's built-in voice.

## Run it locally

Requires Node.js 24 (Awen uses the built-in `node:sqlite`).

```bash
npm install
cp .env.example .env      # then paste your Groq key into GROQ_API_KEY
npm start                 # open http://localhost:3000
```

Get a free key at https://console.groq.com/keys.

**No key?** Set `GROQ_MOCK=1` in `.env` to click through the whole app with canned replies (no real AI).

The microphone only works on `localhost` or HTTPS.

## Configuration (`.env`)

| Variable | Default | |
| --- | --- | --- |
| `GROQ_API_KEY` | | Required (unless `GROQ_MOCK=1`) |
| `GROQ_MODEL` | `openai/gpt-oss-120b` | Chat model, must support JSON mode |
| `GROQ_BACKUP_MODEL` | `openai/gpt-oss-20b` | Used automatically when the main model hits its per-minute limit |
| `GROQ_STT_MODEL` | `whisper-large-v3-turbo` | Speech-to-text model |
| `PORT` | `3000` | |
| `DB_FILE` | `data/counter-talk.db` | SQLite file |
| `GROQ_MOCK` | `0` | `1` = canned replies for UI testing |

## Deployment (Railway)

The live app at https://awen-production-c7b7.up.railway.app runs on Railway, as the `awen` service in the project's `production` environment.

| Setting | Value |
| --- | --- |
| Source | GitHub `urmid-dev/awen`, branch `main` |
| Builder | Railpack (Railway default), Node 24 |
| Start command | Default: `npm start` from `package.json` |
| Port | Set by Railway through `PORT`; the app reads it |
| Region | US West, 1 replica |
| Restart policy | Restart on failure |
| Variables | `GROQ_API_KEY` and `DB_FILE`, stored in Railway only, never in the repo |
| Storage | No volume attached, so the SQLite database is reset whenever the service redeploys |

**To redeploy** after pushing to `main`: open the service in Railway, go to **Deployments**, and deploy the latest commit. Railway currently shows automatic deploys as unavailable for this service, so new commits are not picked up on their own.

**To set it up from scratch:**

1. In Railway: **New Project → Deploy from GitHub repo**, and pick `urmid-dev/awen` (branch `main`).
2. **Variables:** add `GROQ_API_KEY`. Optionally set `DB_FILE` to choose where the database file goes.
3. **Settings → Networking → Generate Domain** for a public HTTPS address. The microphone only works over HTTPS.
4. Optional: to keep accounts and progress across redeploys, right-click the service → **Attach volume** with mount path `/data`, and set `DB_FILE=/data/awen.db`.

## Data

No user data is included. The SQLite database (names, conversation transcripts, feedback and notebook entries from pilot testing) is excluded because it contains our pilot users' names and words. Recorded audio is sent to Groq for transcription and is never stored by Awen.

## What we built and what we reused

**Built by us:** every prompt, the checklist logic, the 15 missions, the hint and level system, feedback and notebook, both interface versions, and all illustrations.

**Reused:** language and speech models (`openai/gpt-oss-120b`, `openai/gpt-oss-20b`, `whisper-large-v3-turbo`) served by the Groq API; Express; Node's built-in SQLite; the browser's speech synthesis; Railway for hosting. We used an AI coding assistant (Claude Code) for parts of the build.

## Branches

- `main`: the final app (this README).
- `v2-ui`: the travel-game interface, already merged into `main`.
- `awen-front`: the v2 front-end design prototype (fast food and hotel check-in screens and design tokens).
