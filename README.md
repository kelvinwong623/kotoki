# Kotoki (コトキ)

Kotoki is a 100% original, offline-ready, cross-platform Progressive Web App (PWA) for learning Japanese—designed for iPad, iPhone (iOS), Android, and desktop web browsers from one unified codebase.

## Features

- **23 Grammar Lessons (Track I & Track II) + 20 Script Sub-Lessons:**
  - **Track I (L1–12) & Track II (L13–23):** Original grammar breakdowns, furigana-annotated examples, vocabulary, and interactive quizzes.
  - **Hiragana, Katakana & Kanji Courses:** 3 dedicated courses broken into 20 focused sub-lessons (7 Hiragana, 7 Katakana, 6 Kanji covering all 60 starter kanji) with listen-and-learn cards and 100 sub-lesson quizzes.
- **Reader Studio & Sentence Breakdown Helper:** 12 graded stories with tap-to-inspect tokens, sequential audio playback, and a client-side Japanese Sentence Breakdown Helper that splits particles, verbs, and vocabulary with phonetic romaji and one-tap saving to My Deck.
- **Natural Conversational Japanese (Sensei Bot & Standalone AI Sensei Tutor):**
  - **Local Phrasing (36 phrases):** Side-by-side comparisons of stiff textbook phrasing vs. how locals in Japan actually speak (konbini, contractions, softeners, izakaya, aizuchi), with `ja-JP` shadowing practice.
  - **14 Guided Scenarios (8 Textbook + 6 Local Talk):** Multi-turn conversations with quick-reply chips, optional Japanese voice input (`SpeechRecognition`), and optional Live AI Sensei (BYOK Gemini/OpenAI).
  - **Kotoki AI Sensei Tutor (`/tutor.html`):** Dedicated distraction-free conversational tutor workspace accessible directly or via the PWA shortcut, featuring step-by-step live AI coaching (or offline lesson dialogues), shared XP/settings sync, furigana/romaji/auto-speak header toggles, and one-tap phrase saving to My Deck.
- **Spaced Repetition Flashcards (SM-2) & Drills:** 3D flip cards, Conjugation Lab (Guided + 60s Speed Mode), and 38 Particle Drills.
- **Apple Pencil & Touch Writing Pad:** Pressure-sensitive stroke canvas with guide watermarks, crosshairs, undo/clear, and Kana Quick Quiz.
- **Profile, Cross-Platform Sync & Custom Deck:** Progress dashboard across all tracks, **Google / Gmail Cloud Sync (Firebase Auth + Cloud Firestore)** for Web/iOS/Android anywhere, instant **Home Wi-Fi Sync** via `server.py`, custom flashcards, lesson notes, and JSON backup/restore.

## Project Structure

```text
kotopad/
├── server.py                  # Python 3.10+ stdlib static + LAN profile sync server
├── firebase.json              # Firebase Hosting & Firestore deployment configuration
├── firestore.rules            # Strict owner-only Cloud Firestore security rules
├── generate_icons.py          # Pure-Python PNG app icon generator (180, 192, 512 px)
├── tests/test_app.py          # Automated structural, dataset, MIME, and sync API tests
└── public/
    ├── index.html             # Responsive Web / iPad / Android PWA shell
    ├── tutor.html             # Standalone Kotoki AI Sensei Tutor page (/tutor.html)
    ├── manifest.webmanifest   # Cross-platform PWA manifest (any + maskable icons & shortcuts)
    ├── sw.js                  # Offline-first service worker (bypasses /api/*)
    ├── css/styles.css         # "Washi Studio" light/dark responsive theme
    ├── icons/                 # Generated PNG icons
    └── js/
        ├── app.js             # Router, header toggles, auto-sync & portals
        ├── tutor.js           # Standalone AI Sensei Tutor controller (/tutor.html)
        ├── state.js           # LocalStorage persistence, SM-2 SRS & multi-device merge
        ├── cloud-sync.js      # Firebase Google Sign-In/Firestore + LAN profile sync
        ├── audio.js           # Furigana parser, HTML escaping & ja-JP speech synthesis
        ├── conjugator.js      # Rule-based Japanese verb & adjective conjugator
        ├── data/
        │   ├── curriculum-track1.js  # Track I (Lessons 1–12)
        │   ├── curriculum-track2.js  # Track II (Lessons 13–23)
        │   ├── script-courses.js     # Hiragana (7), Katakana (7), Kanji (6) sub-lessons
        │   ├── natural-japanese.js   # 36 local phrases & 6 local Tokyo scenarios
        │   ├── readings.js           # 12 graded beginner stories
        │   ├── kana-kanji.js         # 46 Hiragana, 46 Katakana, 25 Dakuten, 60 Kanji
        │   └── roleplay.js           # 8 guided scenarios & 38 particle drills
        └── views/
            ├── roadmap.js     # Track I, Track II & Script Sub-Lesson Studios
            ├── reader.js      # Graded stories & Sentence Breakdown Helper
            ├── flashcards.js  # 3D SRS flashcards
            ├── drills.js      # Conjugation Lab & Particle Drills
            ├── writing.js     # Apple Pencil / pointer writing pad
            ├── chat.js        # Sensei Bot, Local Phrasing & Live AI
            └── custom.js      # Profile Dashboard, Google/Wi-Fi Sync, Deck, Notes & Settings
```

## Run Locally & Install on Web, iPad (iOS) & Android

Kotoki requires only **Python 3.10+** (zero build tools or npm packages needed to run locally):

```bash
python server.py
```

- **Web Browser (PC / Mac):** Open `http://localhost:8765` (or `http://localhost:8765/tutor.html` for the standalone **Kotoki AI Sensei Tutor**).
- **iPad & iPhone (iOS Safari):** Open the printed LAN URL (`http://<PC-IP>:8765`) in Safari → **Share** → **Add to Home Screen**.
- **Android (Chrome):** Open `http://<PC-IP>:8765` (or your HTTPS URL) in Chrome → **Menu (⋮)** → **Install App**.

## Cross-Platform Sync (Web + iOS + Android)

1. **Instant Home Wi-Fi Sync:** While connected to your local `server.py`, open **Profile & Deck**, enter your Gmail/email under **Instant Home Wi-Fi Sync**, and connect on each device on your Wi-Fi.
2. **Google / Gmail Cloud Sync Anywhere (Firebase Spark Free Tier):**
   - Create a free Firebase project, enable **Authentication → Google Sign-In**, add your domain (and `localhost` if testing locally) to **Authorized domains**, and create a **Cloud Firestore** database.
   - Deploy rules and hosting with `firebase deploy` (using `firebase.json` and `firestore.rules`), or paste your Firebase Web App config into **Profile & Deck → Connect Your Free Firebase Project**.

## GitHub Remote Setup

Local version history is tracked on the `main` branch. To push to your GitHub repository later:

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
