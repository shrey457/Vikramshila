# Vikramshila

Vikramshila turns YouTube playlists into structured, trackable courses. It provides a distraction-free player with per-video completion tracking, timestamped notes, curated exam modules, and custom playlist importing stored locally in your browser.

## Features

- **Distraction-free player:** Embedded YouTube player with playlist navigation, completion tracking, and video reordering or removal.
- **Timestamped notes:** Save, edit, jump to timestamps, and export notes as `.txt` files per video.
- **Local persistence:** Enrolled courses, progress, theme preference, and notes are stored in `localStorage` via Zustand with no account or database required.
- **Curated catalog:** Pre-configured JEE Physics playlists with handwritten notes links (additional subjects and exams are marked as Coming Soon).
- **Custom playlist import:** Import any public YouTube playlist by URL or playlist ID, organized by exam and subject.

## Tech Stack

- React 19, TypeScript, Vite
- Material UI (`@mui/material`, `@mui/icons-material`)
- React Router 7
- Zustand (with `persist` middleware)
- `react-youtube`

## Local Development

### Prerequisites

- Node.js 20+ (Node 22 recommended)
- npm

### Setup

```bash
git clone https://github.com/shrey457/Vikramshila.git
cd Vikramshila
npm ci
npm run dev
```

When running locally, the Vite config defaults `base` to `/Vikramshila/` (matching GitHub Pages), so open the local URL printed in the terminal (e.g., `http://localhost:5173/Vikramshila/`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build production assets into `dist/` |
| `npm run preview` | Serve the production `dist/` build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run generate-catalog` | Regenerate `src/data/catalog.ts` from `src/data/catalog-input.json` |

## Project Structure

```text
├── .github/workflows/deploy.yml  # GitHub Pages build and deploy workflow
├── api/playlist.js               # Vercel serverless endpoint for YouTube playlist fetching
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
├── vercel.json                   # Vercel SPA rewrite rules (excluding /api/*)
└── vite.config.ts                # Automatic base path for Vercel vs. GitHub Pages
```

## Deployment

`vite.config.ts` sets `base` automatically based on the target environment (`/` when `VERCEL` is set, `/Vikramshila/` otherwise), and `App.tsx` passes `import.meta.env.BASE_URL` to `BrowserRouter`.

### GitHub Pages

1. Push the repository to the `main` branch.
2. In your GitHub repository, open **Settings > Pages > Build and deployment** and set **Source** to **GitHub Actions**.
3. `.github/workflows/deploy.yml` builds `dist/` and deploys it to GitHub Pages, with `public/404.html` and `index.html` handling client-side route refreshes.

### Vercel

1. Import the repository in Vercel and deploy with the default Vite preset (`npm run build`, output directory `dist`).
2. `vercel.json` rewrites non-API routes to `/index.html`, and `api/playlist.js` handles `/api/playlist?id=...` server-side directly against YouTube without relying on third-party CORS proxies.

## Adding Playlists to a Subject

Curated courses live in `src/data/catalog.ts`, which can be generated automatically from `src/data/catalog-input.json` (recommended) or edited directly.

### Option 1: Using `catalog-input.json` (Recommended)

1. Open `src/data/catalog-input.json` and find the exam and subject (for example, `"id": "jee"` -> `"id": "maths"`).
2. If the subject (or its parent exam) has `"comingSoon": true`, remove that property so it becomes active in the UI.
3. Add or update categories inside `"categories"`, and list each YouTube playlist either as an object with optional notes or as a plain URL/ID string:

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
          "id": "https://www.youtube.com/playlist?list=PL...",
          "channel": "Channel Name",
          "notesUrl": "https://drive.google.com/..."
        },
        "PLAnotherPlaylistIdHere"
      ]
    }
  ]
}
```

4. Run the catalog generator to fetch playlist titles, first video thumbnails, and total durations:

```bash
npm run generate-catalog
```

5. Run `npm run build` to verify there are no TypeScript or build errors, then commit/push `src/data/catalog-input.json` and the generated `src/data/catalog.ts`.

### Option 2: Editing `src/data/catalog.ts` Directly

If you do not want to run the generator script (for instance, when editing directly on GitHub), update the subject in `src/data/catalog.ts` by removing `"comingSoon": true` and adding playlist entries in this shape:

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

Any exam or subject with `"comingSoon": true` or zero playlists automatically shows **Coming Soon** in the UI.

## License

This project is open-source under the MIT License.
