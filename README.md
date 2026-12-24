<p align="center">
  <img src="./logo.png" alt="lingo logo" width="88" height="88" />
</p>

<h1 align="center">lingo</h1>

<p align="center">
  A Duolingo-inspired, zero-build language learning web app featuring 6 language courses, multi-profile management, saved answer history, native TTS pronunciation, cross-device haptic feedback, and a full gamification loop.
</p>

---

## Features

### 6 Language Courses (39 Nodes · 129 Exercises)

| Language | Native Name | Locale | Units | Highlights |
| :--- | :--- | :--- | :---: | :--- |
| **Spanish** | Español | `es-ES` | 3 | Greetings & basics, café & numbers, travel & directions |
| **French** | Français | `fr-FR` | 2 | Salutations, boulangerie, numbers 1–5 |
| **Japanese** | 日本語 | `ja-JP` | 1 | Greetings, food & drink (kana + romaji) |
| **Hindi** | हिन्दी | `hi-IN` | 1 | Namaste, everyday phrases, food & chai (Devanagari + romaji) |
| **Tamil** | தமிழ் | `ta-IN` | 2 | Vanakkam, food & drink, family & home, numbers 1–5 |
| **Telugu** | తెలుగు | `te-IN` | 2 | Namaskaram, food & chai, people & home, numbers 1–5 |

Every course tracks its own progress independently and includes **Unit Guidebooks** with grammar tips and tap-to-listen phrase cards.

### 6 Interactive Exercise Types

- **Multiple Choice** — select the matching meaning (with keyboard shortcuts `1`–`4`)
- **Word Bank** — build translations from tappable word tiles
- **Match the Pairs** — two-column tap matching with audio and wrong-pair shake feedback
- **Listening Comprehension** — normal and slow playback with phonetic hints and gentle auto-play
- **Fill in the Blank** — contextual sentence completion
- **Typed Translation** — accent/diacritic helper buttons and accent-tolerant grading

Missed questions are automatically re-queued at the end of the lesson and stored in **Mistake Review**.

### Pronunciation & Audio Engine

- **Serverless Native TTS (`api/tts.js`)**: Proxies MP3 pronunciation audio for Spanish, French, Japanese, Hindi, Tamil, and Telugu (with `slow=1` mode and edge caching) so audio plays even on devices without local OS voice packs.
- **Hardened Web Speech API Fallback**: Automatically falls back once to `window.speechSynthesis` when running offline or without `/api/tts`, strips parenthetical transliterations before speaking, caches `voiceschanged`, avoids Chromium's `cancel()` race condition, and supports phonetic fallback if no native voice exists.
- **Independent Controls**: Sound effects (Web Audio API chimes) and **Voice Pronunciation** toggle separately under **Profile → Preferences & Data** (includes a **Test** button for the active language).

### Cross-Device Vibration & Haptic Feedback

- **Android Phones & Tablets**: Fires a double-buzz (`[180, 60, 180]` on wrong answers/skips, `[110, 45, 110]` on wrong pair matches) synchronously inside the tap gesture, resetting queued buzzes first for reliability on Chrome, Edge, Firefox, and Samsung Internet.
- **iOS / iPadOS Safari (17.4+ / 18+)**: Uses a hidden native `<input type="checkbox" switch>` trigger for Taptic Engine haptic pulses when `navigator.vibrate` is unavailable.
- **Visual Shake Fallback**: Animates wrong option cards and the bottom feedback dock on all devices (including desktops and silent-mode phones).
- Toggleable with a live **Test** button under **Profile → Preferences & Data → Vibration on Wrong Option**.

### Profile Management

- **Create & Edit Profiles**: Choose between the **Phoenix Logo** or **12 emoji avatars**, pick an avatar ring color, set display name, `@username`, learning motto, starting language, daily XP goal (`10` / `20` / `30` / `50` XP), and preferred theme (`Auto` / `Light` / `Dark`).
- **Profile Manager Modal**: Search across profiles, view last-active timestamps, answered counts, and accuracy %, and directly **Switch**, **Edit**, **Duplicate**, **Export JSON**, or **Delete** any profile.
- **Optional 4-Digit PIN Lock**: Add a local convenience PIN to protect individual profiles on shared devices.
- **Safe Backups**: Export a single profile or all profiles as JSON, and import JSON backups with safe merging (existing profiles are preserved). Resetting progress keeps your profile name, avatar, PIN, and theme.

### Saved Answers & Mid-Lesson Resume

- **Saved Answers Bank** (in **Practice Hub**): Automatically logs every answered question (correct & missed, latest 200 entries plus lifetime accuracy totals) with your answer vs. the correct answer, timestamps, audio playback, **All / Correct / Missed** filters, search, and **Practice Saved**.
- **Mid-Lesson Auto-Save**: Every checked answer saves your active lesson queue. Use **Save & Exit** when pausing and pick up right where you left off from the **Resume saved lesson** banner on the **Learn** path.

### Gamification

- **Hearts**, **Gems**, **Daily Streaks** (7-day calendar & Streak Freeze), **Daily XP Goals**, **Daily Quests** with claimable gem rewards, **Double XP Boost** (15-minute live timer), **Bonus Treasure Chests**, **Sapphire League** leaderboard, **Achievements** (`Wildfire`, `Scholar`, `Sharpshooter`, `Polyglot`), **Shop** with unlockable **Phoenix Styles**, and confetti celebrations.

---

## Project Structure

```text
lingo-app/
├── api/
│   └── tts.js                # Vercel serverless endpoint for /api/tts MP3 pronunciation
├── index.html                # Complete app UI, styles, curriculum, audio & state engine
├── logo.png                  # 256×256 transparent Phoenix logo & og:image
├── apple-touch-icon.png      # 180×180 home-screen icon
├── favicon.png               # 64×64 browser tab icon
├── vercel.json               # Static config & security headers for Vercel
└── README.md
```

---

## Local Setup & Preview

No build step or `npm install` is required.

```bash
git clone https://github.com/invincible2002/lingo-app.git
cd lingo-app
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

> **Note:** When served with a plain static server (like `python3 -m http.server`), `/api/tts` is not running, so pronunciation automatically falls back to your browser's built-in `window.speechSynthesis`. To run the `/api/tts` serverless function locally, use `vercel dev`.

---

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import `lingo-app`.
3. Keep the default project settings:
   - **Framework Preset:** `Other`
   - **Build Command:** *(empty)*
   - **Output Directory:** *(empty or `.`)*
4. Click **Deploy**. Vercel automatically serves `index.html`, static image assets, and mounts `api/tts.js` at `/api/tts`.

Every subsequent push to `main` triggers an automatic deployment.

---

## API Reference

### `GET /api/tts`

Proxies clear MP3 pronunciation audio with edge caching (`Cache-Control: public, max-age=86400, s-maxage=604800`).

| Query Param | Required | Description |
| :--- | :---: | :--- |
| `text` | Yes | Word or phrase to speak (parenthetical transliterations are stripped; max 180 chars) |
| `lang` | No | Language code: `es`, `fr`, `ja`, `hi`, `ta`, `te`, or `en` (defaults to `en`; regional forms like `ta-IN` are normalized) |
| `slow` | No | `1` or `true` for slower pronunciation speed |

**Responses:** `200 OK` (`audio/mpeg`), `400 Bad Request` (missing/empty `text`), `502 Bad Gateway` (upstream unavailable).

---

## Keyboard Shortcuts (Inside Lessons)

| Key | Action |
| :--- | :--- |
| `1` – `4` | Select option in Multiple Choice or Fill in the Blank |
| `Enter` | Check answer / Continue to next exercise |
| `Escape` | Open pause menu (`Save & Exit` / `Keep Learning` / `Discard`) |

---

## Storage & Privacy

- All profiles, progress, saved answers, and settings are stored **locally in your browser** via `localStorage` (`lingo_clone_profiles_v1`; legacy `lingo_clone_v1` saves migrate automatically).
- Use **Profile → Preferences & Data → Export** to back up or move your data between devices.
- Optional 4-digit profile PINs are stored locally as a convenience lock for shared devices and are **not** server-side authentication.
