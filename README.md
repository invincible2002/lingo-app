# lingo — Interactive Language Learning App

A Duolingo-inspired language learning web app built with vanilla HTML, CSS, JavaScript, and Tailwind CSS — zero build step required, ready to deploy directly to **GitHub** and **Vercel**.

## Features

- **6 Switchable Language Courses** (39 nodes, 129 exercises):
  - **Spanish** (`Español`) — 3 units
  - **French** (`Français`) — 2 units
  - **Japanese** (`日本語`) — 1 unit
  - **Hindi** (`हिन्दी`) — 1 unit
  - **Tamil** (`தமிழ்`) — 2 units
  - **Telugu** (`తెలుగు`) — 2 units
- **6 Interactive Exercise Types**: Multiple choice (with keyboard shortcuts `1`–`4`), Word bank builder, Match the pairs, Listening comprehension (normal & slow via Web Speech API), Fill in the blank, and Typed translation (with diacritic buttons).
- **Better Profile Management**: Dedicated Profile Manager modal with search, per-profile edit, duplicate, single-profile JSON export, merge-safe JSON import, delete, optional 4-digit PIN lock, last-active timestamps, accuracy badges, daily XP goals, and per-profile theme (`Auto` / `Light` / `Dark`).
- **Saved Answers & Mid-Lesson Resume**: Automatically saves every answered question (correct & missed) with filter/search, audio playback, and `Practice Saved` review — plus automatic mid-lesson auto-save so you can resume where you left off.
- **Wrong-Option Vibration & Shake**: Haptic buzz via `navigator.vibrate` on supported mobile devices (toggleable with a `Test` button) plus visual shake feedback on desktop/iOS.
- **Full Gamification**: Hearts, gems, daily streaks, streak freezes, bonus treasure chests, unit guidebooks, daily quests, Sapphire League leaderboard, Shop with Phoenix Styles, Double XP boost, Web Audio sound effects, and confetti celebrations.
- **Automatic Light & Dark Mode** (`prefers-color-scheme`).

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the defaults (**Framework Preset**: `Other`, **Build Command**: empty, **Output Directory**: `.`).
4. Click **Deploy**.

## Local Preview

Open `index.html` directly in any modern browser, or run:

```bash
python3 -m http.server 8000
```
