# Vikramshila

*(Formerly **Pojiverse**. I renamed the project to Vikramshila, so if you came looking for Pojiverse, this is the exact same project.)*

I built Vikramshila to turn YouTube playlists into structured courses you can actually finish without getting pulled into sidebar recommendations. You get a clean embedded player, per-video completion tracking, timestamped notes, a curated starter catalog, and custom playlist importing. Everything stays in your browser with no account or database to deal with.

**Live Site:** [https://shrey457.github.io/Vikramshila/](https://shrey457.github.io/Vikramshila/)

![Vikramshila course player showing a JEE Physics playlist, completion tracking, and Course Content sidebar](docs/player.jpg)

## What It Does

* **Distraction-free player:** Watches inside an embedded YouTube player with playlist navigation, completion checkboxes, and controls to reorder or remove videos.
* **Timestamped notes:** Save and edit notes tied to exact video timestamps, jump back to any spot with one click, and export a video's notes as a `.txt` file.
* **No backend or login needed:** I store enrolled courses, progress, theme preference, and notes in `localStorage` via Zustand so your data stays on your device.
* **Curated catalog:** Comes pre-loaded with JEE Physics playlists and handwritten notes links. Other subjects and exams are marked as Coming Soon for now.
* **Custom playlist import:** Paste any public YouTube playlist URL or playlist ID and organize it under an exam and subject.

## Tech Stack

* React 19, TypeScript, Vite
* Material UI (`@mui/material`, `@mui/icons-material`)
* React Router 7
* Zustand (with `persist` middleware)
* `react-youtube`

## A Few Things I Did Under the Hood

* I host this on **GitHub Pages** as a static site, so `src/utils/youtube.ts` handles playlist fetching directly from the browser (API, Invidious, scraper, Piped) with no server required.
* I kept `vite.config.ts` switching `base` automatically (`/` when `VERCEL` is set, `/Vikramshila/` otherwise) and passed `import.meta.env.BASE_URL` into `BrowserRouter` in `App.tsx`, so anyone who wants to self-host on Vercel with the included `api/playlist.js` serverless proxy can deploy the same repo as-is.
* I wrote `scripts/generate-catalog.cjs` so I wouldn't have to manually look up titles, first video thumbnails, and durations every time I wanted to add playlists.

## Run It Locally

You'll need **Node.js 20+** (Node 22 recommended) and **npm**.

```bash
git clone [https://github.com/shrey457/Vikramshila.git](https://github.com/shrey457/Vikramshila.git)
cd Vikramshila
npm ci
npm run dev
```

Because `vite.config.ts` defaults `base` to `/Vikramshila/` (to match GitHub Pages), open the exact URL Vite prints in your terminal (usually `http://localhost:5173/Vikramshila/`).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server |
| `npm run build` | Type-checks (`tsc -b`) and builds production files into `dist/` |
| `npm run preview` | Serves the `dist/` build locally |
| `npm run lint` | Runs ESLint across the repo |
| `npm run generate-catalog` | Rebuilds `src/data/catalog.ts` from `src/data/catalog-input.json` |

## Project Structure

```text
├── .github/workflows/deploy.yml  # GitHub Pages build and deploy workflow
├── api/playlist.js               # Optional Vercel serverless endpoint for YouTube playlist fetching
├── docs/
│   └── player.jpg                # README course player screenshot
├── public/
│   ├── 404.html                  # SPA route redirect for GitHub Pages
│   └── .nojekyll                 # Bypass Jekyll processing on GitHub Pages
├── scripts/generate-catalog.cjs  # Fetches metadata to build src/data/catalog.ts
├── src/
│   ├── components/               # Layout, Navbar, Footer
│   ├── data/                     # catalog-input.json and generated catalog.ts
│   ├── store/useStore.ts         # Persistent Zustand store
│   ├── utils/
│   │   ├── helpers.ts            # URL/ID sanitization, duration & catalog helpers
│   │   └── youtube.ts            # Playlist fetching (API, Invidious, scraper, Piped)
│   └── views/                    # Home, SelectExam, ExamDetail, Dashboard, CoursePlayer
├── vercel.json                   # Optional Vercel SPA rewrite rules (excluding /api/*)
└── vite.config.ts                # Automatic base path for GitHub Pages (default) vs. Vercel
```

## Deployment

### GitHub Pages (Current Live Host)

1. Push to the `main` branch.
2. Open **Settings > Pages > Build and deployment** in your repo and set **Source** to **GitHub Actions**.
3. `.github/workflows/deploy.yml` builds `dist/` and deploys it. `public/404.html` and `index.html` handle client-side route refreshes.

### Vercel (Optional Self-Hosting)

I don't host the live site on Vercel, but the config files are still in the repo if you want to deploy your own copy with a server-side playlist proxy instead of relying on third-party CORS proxies:

1. Import the repo in Vercel and stick with the default Vite preset (`npm run build`, output directory `dist`).
2. `vercel.json` rewrites non-API routes to `/index.html`, while `api/playlist.js` handles `/api/playlist?id=...` directly against YouTube server-side.

## Adding Playlists to a Subject

Curated courses live in `src/data/catalog.ts`. I normally update `src/data/catalog-input.json` and run the generator script, or you can edit `catalog.ts` directly.

### Option 1: Using `catalog-input.json` (Recommended)

1. Open `src/data/catalog-input.json` and find the exam and subject (for example, `"id": "jee"` -> `"id": "maths"`).
2. Remove `"comingSoon": true` from the subject (or its parent exam) if it's still there, so it shows up as active.
3. Add or edit categories under `"categories"`, listing each YouTube playlist either as an object with optional notes or as a plain URL/ID string:

```json
{
  "id": "maths",
  "title": "Mathematics",
  "categories": [
    {
      "id": "calculus",
      "title": "Calculus",
      "playlists": [
        {
          "id": "[https://www.youtube.com/playlist?list=PL](https://www.youtube.com/playlist?list=PL)...",
          "channel": "Channel Name",
          "notesUrl": "[https://drive.google.com/](https://drive.google.com/)..."
        },
        "PLAnotherPlaylistIdHere"
      ]
    }
  ]
}
```

4. Run the generator to fetch titles, first video thumbnails, and total durations:

```bash
npm run generate-catalog
```

5. Run `npm run build` to check for TypeScript or build errors, then commit and push both `src/data/catalog-input.json` and `src/data/catalog.ts`.

### Option 2: Editing `src/data/catalog.ts` Directly

If you're editing right on GitHub and don't want to run the script, remove `"comingSoon": true` from the subject and add entries in this shape:

```ts
{
  id: "PL...",
  title: "Playlist Title",
  description: "Channel or Instructor Name",
  firstVideoId: "11CharVideoId", // optional, used for the card thumbnail
  notesUrl: "https://...",      // optional, adds a Handwritten Notes button
  durationHours: 12.5           // optional, displayed on the course card
}
```

Any exam or subject with `"comingSoon": true` or zero playlists automatically displays **Coming Soon** in the UI.

## License

MIT License.

## Author

Built by [Shreyash Chaturvedi (@shrey457)](https://github.com/shrey457).
