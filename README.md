# WapWrapped

Turn any exported WhatsApp chat into a shareable, animated set of story cards — **100% locally in your browser**.

**Live site:** [https://www.wapwrapped.cv/](https://www.wapwrapped.cv/)

> **Privacy promise:** Don't trust us? Load the site once, turn on **Airplane Mode**, and upload your chat. Nothing is ever uploaded, stored, or sent to any server.

---

## Features

- **100% Client-Side & Offline-First (PWA):** Once loaded, a Service Worker caches the app shell, assets, and fonts so WapWrapped works even with zero internet connection.
- **Upload Any Exported Chat:** Supports both `.txt` and `.zip` exports straight from Android and iOS WhatsApp (1-on-1 or group chats).
- **Flexible Time Scope:** Relive your **All Time** history or filter down to any individual year detected in the chat.
- **Who's Who Picker:** Choose which sender you are — and in group chats, compare yourself against **Everyone** or a specific person.
- **14 Interactive Portrait Cards:** Swipe vertically or horizontally, tap edges, use arrow keys (`←` `→` `↑` `↓` `Space`), auto-play, jump via the overview grid, or customize display names on the fly.
- **Privacy-Safe Sharing & Export:** Download any card as a crisp high-DPI PNG (`html-to-image`). For uploaded chats, Share uses the Web Share API with the rendered image card or copies a spoiler-free summary — private message text is never placed in URLs.
- **Responsive & Accessible:** Works across phones, tablets, landscape screens, and desktops with `prefers-reduced-motion` support.

---

## The 14 Story Cards

1. **Cover** — Dynamic year or All-Time lockup with personalized names
2. **Total Messages** — Total count, daily average, and animated split bar comparison
3. **Where It All Started** — Opening text messages rendered as WhatsApp-style bubbles with timestamps and date
4. **Favourite Time** — Full **24-hour** activity chart (`12 AM` – `11 PM`) with peak hour analog clock and count highlight
5. **One Emoji. Your Entire Year.** — Overall top emoji, top 3 runners-up in floating bubbles, and **each person's #1 most used emoji**
6. **Monthly Activity** — Smooth cubic-bezier spline curve highlighting your peak month and daily average
7. **Who Started the Conversations?** — Thick rounded donut chart with percentages inside the ring plus median reply speed
8. **The World Was Sleeping. Not You.** — **Longest Late Night Talk** showing total duration, date, start-to-end digital-clock timeframe, and message count
9. **Sleep Was Clearly Optional.** — Midnight through `4 AM` hourly breakdown
10. **So... What Happened Here?** — Longest silence gap with horizontal timeline and real text messages (automatically skips `<sticker omitted>`, `<video omitted>`, and other media stubs)
11. **Double Texts** — Side-by-side comparison of consecutive message bursts
12. **The Emotional Department** — Grouped comparison of `miss you`, `love you`, `sorry`, and `haha` with automatic multiplier highlight
13. **Official Chat Verdict** — Custom relationship archetype card scored across your **entire chat history** with tagline, compliment, traits, and 3 data receipts
14. **Ending** — Personalized outro with Share, PNG Download, Replay, and New Chat actions

---

## How It Works

All processing happens in memory inside your browser tab:

1. **Unpack & Parse (`src/lib/chatParser.ts`):**
   - If you drop a `.zip`, `jszip` extracts the chat `.txt` file in memory.
   - Auto-detects `DMY` / `MDY` / `YMD` date order, 12-hour (`am/pm`) and 24-hour clocks, Android dashed and iOS bracketed line formats, invisible Unicode directional marks (`\u200e`, `\u202f`), and multi-line messages.
   - Filters out system/encryption notices and deleted-message placeholders, and tags media stubs (`sticker`, `video`, `image`, `audio`, `gif`, `document`) so they never clutter quote bubbles while still contributing to archetype signals.

2. **Compute Stats (`src/lib/wrappedStats.ts`):**
   - Filters messages by your chosen scope (`all` or a specific year).
   - Calculates volume, 24-hour and 12-month distributions, emoji leaderboards (using `Intl.Segmenter` when available for accurate grapheme/emoji grouping), conversation sessions (`6h` silence boundary), reply speeds, midnight-crossing continuous night talks (`10 PM – 5:59 AM`, `45m` max gap), longest silence gap, double-text bursts (`10m` unanswered gap), and phrase counts.

3. **Score Chat Archetype (`src/lib/archetypeEngine.ts`):**
   - Evaluates **17 distinct archetypes** across your full chat history using normalized `0–100` multi-signal scores, minimum evidence thresholds, and specificity tie-breaking (with an honest fallback for very short chats):
     - *3 AM Confidants / Squad*, *Soft-Hearted Souls*, *Softest Apologizers*, *Daily Ritual*, *Always-On Hangout*, *Seasonal Besties / Squad*, *Comedy & Chaos Duo / Crew*, *Meme Headquarters*, *Double-Text Legends*, *{Month} Obsession*, *Emoji Poets*, *Mirror Energy*, *Spark & Reply Duo*, *Timeless Classics*, *Voice Note Veterans*, *Questionable Philosophers*, and *The Plot Twisters*.

4. **Render & Export (`src/App.tsx`, `src/slides/*`):**
   - Animated portrait cards built with React and Framer Motion.
   - PNG capture via `html-to-image` (with a `skipFonts` fallback for offline resilience).

---

## Tech Stack

- **UI & Build:** React 19, TypeScript, Vite, Tailwind CSS v4
- **Animation:** Framer Motion
- **Parsing & Export:** JSZip, `html-to-image`
- **Icons:** Lucide React
- **Offline Support:** Custom Service Worker (`public/sw.js`) + Web App Manifest (`public/manifest.webmanifest`)

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Project Structure

```text
wapwrapped/
├── public/
│   ├── icon.svg
│   ├── manifest.webmanifest
│   └── sw.js                     # Offline PWA Service Worker
├── src/
│   ├── components/
│   │   ├── HomeScreen.tsx        # Minimal editorial landing & drop zone
│   │   ├── HomeCardFan.tsx       # Responsive angled 3D side-view card wave
│   │   ├── SlideChrome.tsx       # Progress bar, controls & close button
│   │   ├── SlideOverview.tsx     # Chapter jump grid
│   │   ├── CustomizeModal.tsx    # Edit display names live
│   │   ├── CountUp.tsx           # Animated hero counters
│   │   └── OrganicShapes.tsx     # Shared SVG blobs, stars & bubbles
│   ├── data/
│   │   └── wrappedData.ts        # Slide metadata, helpers & demo defaults
│   ├── lib/
│   │   ├── chatParser.ts         # Client-side .txt / .zip WhatsApp parser
│   │   ├── wrappedStats.ts       # Stats & late-night session engine
│   │   └── archetypeEngine.ts    # 17-archetype multi-signal scorer
│   ├── slides/                   # All 14 interactive story card components
│   ├── App.tsx                   # Navigation, gestures, share & PNG export
│   ├── index.css                 # Tokens, responsive stage & animations
│   └── main.tsx                  # App mount & Service Worker registration
├── index.html
├── package.json
└── vite.config.ts
```

---

## Privacy Note

This repository's `.gitignore` excludes personal WhatsApp exports (`*_chat.txt`, `WhatsApp Chat with *.txt`, `WhatsApp Chat with *.zip`) alongside `node_modules/` and `dist/` so chat files are never accidentally committed.

---

If you enjoyed WapWrapped, feel free to leave a ⭐ on [GitHub](https://github.com/Divyansh921/wapwrapped)!
