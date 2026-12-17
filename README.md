# KotoPad (コトパッド)

KotoPad is a 100% original, offline-ready, iPad-first Progressive Web App (PWA) for learning Japanese from beginner foundations through elementary fluency (23 lessons across Track I and Track II).

## Features

- **23 Structured Lessons (Track I & Track II):** Original grammar explanations, patterns, furigana-annotated examples, vocabulary lists, and dialogues across Lessons 1–23.
- **Spaced Repetition Flashcards (SM-2):** Study due cards, individual lessons, full vocabulary decks, or your own custom flashcards with 3D flip animations and interval previews.
- **Interactive Drills:** Multiple-choice quizzes, tactile sentence-builder word tiles, live verb/adjective conjugation tables & drills, and a 60-second Speed Round.
- **Apple Pencil Writing Pad:** Practice Hiragana, Katakana, Dakuten/Handakuten, and 60 Starter Kanji on a pressure-sensitive canvas with crosshair guides, stroke tips, ink colors, and undo/clear controls.
- **Sensei Bot:** Practice 8 offline Guided Roleplay Scenarios with quick-reply chips and feedback, or optionally connect your own Gemini/OpenAI API key (stored strictly in browser `localStorage`) for live AI conversation practice.
- **Custom Deck, Notes & Backup:** Create personal flashcards, save per-lesson study notes, toggle furigana/romaji/dark mode, and export/import your full progress as JSON.
- **Web Speech Pronunciation:** Built-in `ja-JP` `speechSynthesis` audio playback at normal (`1.0x`) and slow (`0.7x`) speeds.

## Project Structure

```text
kotopad/
├── server.py                  # Python 3.10+ stdlib static server with LAN IP detection
├── generate_icons.py          # Pure-Python PNG app icon generator (180, 192, 512 px)
└── public/
    ├── index.html             # App shell, sidebar & portrait bottom-nav
    ├── manifest.webmanifest   # PWA manifest for standalone iPad installation
    ├── sw.js                  # Offline-first service worker
    ├── css/styles.css         # "Washi Studio" light/dark responsive theme
    ├── icons/                 # Generated PNG icons
    └── js/
        ├── app.js             # App router, header toggles, modal & toast portals
        ├── state.js           # LocalStorage persistence, SM-2 SRS, export/import
        ├── audio.js           # Furigana parser, HTML escaping & ja-JP speech synthesis
        ├── conjugator.js      # Rule-based Japanese verb & adjective conjugator
        ├── data/
        │   ├── curriculum-track1.js  # Track I (Lessons 1–12)
        │   ├── curriculum-track2.js  # Track II (Lessons 13–23)
        │   ├── kana-kanji.js         # Kana & 60 Starter Kanji data
        │   └── roleplay.js           # 8 offline guided roleplay scenarios
        └── views/
            ├── roadmap.js     # Curriculum roadmap & lesson detail tabs
            ├── flashcards.js  # 3D SRS flashcards
            ├── drills.js      # Quizzes, conjugation drills & speed round
            ├── writing.js     # Apple Pencil / pointer writing pad
            ├── chat.js        # Sensei Bot (offline roleplay + optional BYOK AI)
            └── custom.js      # Custom deck, lesson notes, install guide & settings
```

## Run Locally & Install on iPad (LAN Wi-Fi)

KotoPad has zero build steps and zero external runtime dependencies—only **Python 3.10+** is required.

1. Start the local server from the `kotopad` directory:

   ```bash
   python server.py
   ```

   Optional flags: `python server.py --port 8765 --host 0.0.0.0`.

2. On your desktop, open `http://localhost:8765`.
3. On your iPad (connected to the same Wi-Fi network):
   - Open **Safari** and go to the LAN URL printed in your terminal (`http://<PC-IP>:8765`).
   - Tap the **Share** button in Safari's toolbar.
   - Tap **Add to Home Screen** → **Add**.
   - Launch **KotoPad** from your iPad Home Screen for a full-screen, offline-capable studio experience.

> **Note:** On a local `http://` LAN address, Safari works great for standalone Add to Home Screen, though full HTTPS service worker caching requires `localhost` or an HTTPS host.

## Free HTTPS Hosting Options

Because `public/` is a pure static site with relative/root-absolute ES modules, you can deploy it for free on any static host:

### 1. Firebase Hosting (Spark Free Plan)
1. Install Firebase CLI (`npm install -g firebase-tools`) and sign in (`firebase login`).
2. Initialize hosting inside `kotopad/` (`firebase init hosting`), setting `public` as your public directory and answering `No` to overwriting `public/index.html`.
3. Deploy:
   ```bash
   firebase deploy --only hosting
   ```

### 2. Cloudflare Pages
1. Push this repository to GitHub/GitLab (or drag-and-drop `public/` in the Cloudflare Pages dashboard).
2. Create a new Pages project with **Build command** left blank and **Build output directory** set to `public`.
3. Deploy to receive a free `*.pages.dev` HTTPS URL.

### 3. GitHub Pages
1. Push the repository to GitHub.
2. Open **Settings → Pages** and deploy from a GitHub Actions static workflow pointing at `public/` (or place the contents of `public/` in the published root/docs directory). Note that if hosted under a subpath like `/repo-name/`, root-absolute `/...` paths in `index.html` and `sw.js` are best served from a root domain such as Firebase Hosting, Cloudflare Pages, or a custom domain.
