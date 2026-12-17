const fs = require('fs');
const path = require('path');

// Sleep helper
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper to extract playlist ID from URL or string
const getPlaylistId = (url) => {
  if (!url) return null;
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (trimmed.startsWith('PL') && trimmed.length >= 18) return trimmed;
  try {
    const urlObj = new URL(trimmed.includes('://') ? trimmed : `https://${trimmed}`);
    return urlObj.searchParams.get('list');
  } catch (e) {
    const match = trimmed.match(/[&?]list=([^&]+)/i);
    return match ? match[1] : null;
  }
};

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
];

const findKey = (obj, key) => {
  if (obj !== null && typeof obj === 'object') {
    if (obj[key] !== undefined) return obj[key];
    for (const k in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, k)) {
        const result = findKey(obj[k], key);
        if (result !== undefined) return result;
      }
    }
  }
  return undefined;
};

const findAllKeys = (obj, key, acc = []) => {
  if (obj !== null && typeof obj === 'object') {
    if (obj[key] !== undefined) acc.push(obj[key]);
    for (const k in obj) {
      if (k !== '__proto__' && Object.prototype.hasOwnProperty.call(obj, k)) {
        findAllKeys(obj[k], key, acc);
      }
    }
  }
  return acc;
};

const extractYtInitialData = (html) => {
  const markerMatch = html.match(/(?:var\s+)?ytInitialData\s*=\s*\{/);
  if (!markerMatch || markerMatch.index === undefined) return null;

  const startIndex = html.indexOf('{', markerMatch.index);
  if (startIndex === -1) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = startIndex; i < html.length; i++) {
    const ch = html[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0) {
        try {
          return JSON.parse(html.slice(startIndex, i + 1));
        } catch {
          return null;
        }
      }
    }
  }
  return null;
};

const parseDurationStr = (durationStr) => {
  if (!durationStr || typeof durationStr !== 'string') return 0;
  const parts = durationStr.trim().split(':').map((p) => parseInt(p, 10));
  if (parts.some(isNaN)) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
};

// Fetch playlist title, description/channel, and first video ID
const fetchPlaylistMetadata = async (playlistId) => {
  console.log(`Fetching metadata for playlist: ${playlistId}...`);

  // 1. Try direct YouTube HTML fetch first (no CORS limitations in Node)
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const url = `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}&hl=en`;
      const userAgent = USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
      const response = await fetch(url, {
        headers: {
          'User-Agent': userAgent,
          'Accept-Language': 'en-US,en;q=0.9',
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache'
        },
        signal: AbortSignal.timeout(10000)
      });

      if (response.ok) {
        const html = await response.text();
        const data = extractYtInitialData(html);
        if (data) {
          const alertRenderer = findKey(data, 'alertRenderer');
          if (alertRenderer) {
            const alertText = JSON.stringify(alertRenderer.text || '');
            if (alertText.includes('does not exist') || alertText.includes('unavailable')) {
              throw new Error('Playlist does not exist or is unavailable');
            }
          }

          const metadata = findKey(data, 'playlistHeaderRenderer') || findKey(data, 'c4TabbedHeaderRenderer');
          const microformat = findKey(data, 'microformatDataRenderer');
          const sidebarPrimary = findKey(data, 'playlistSidebarPrimaryInfoRenderer');
          const sidebarSecondary = findKey(data, 'playlistSidebarSecondaryInfoRenderer');

          const title =
            sidebarPrimary?.title?.runs?.[0]?.text ||
            sidebarPrimary?.title?.simpleText ||
            microformat?.title ||
            metadata?.title?.simpleText ||
            metadata?.title?.runs?.[0]?.text ||
            'Curated Playlist';

          const description =
            sidebarSecondary?.videoOwnerRenderer?.title?.runs?.[0]?.text ||
            sidebarSecondary?.videoOwnerRenderer?.title?.simpleText ||
            metadata?.ownerText?.runs?.[0]?.text ||
            metadata?.ownerText?.simpleText ||
            'YouTube';

          let firstVideoId = undefined;
          let totalSeconds = 0;

          const playlistVideoList = findKey(data, 'playlistVideoListRenderer');
          const contents = playlistVideoList?.contents;
          if (Array.isArray(contents) && contents.length > 0) {
            for (const item of contents) {
              const v = item.playlistVideoRenderer;
              if (v) {
                if (!firstVideoId && v.videoId) firstVideoId = v.videoId;
                totalSeconds += parseDurationStr(v.lengthText?.simpleText);
              }
            }
          }

          // Fallback to YouTube's newer lockupViewModel structure
          if (!firstVideoId) {
            const lockups = findAllKeys(data, 'lockupViewModel');
            const seen = new Set();
            for (const lockup of lockups) {
              const vId = lockup?.contentId;
              if (!vId || seen.has(vId)) continue;
              seen.add(vId);
              if (!firstVideoId) firstVideoId = vId;
              const badge = findKey(lockup?.contentImage, 'thumbnailBadgeViewModel');
              totalSeconds += parseDurationStr(badge?.text);
            }
          }

          if (firstVideoId) {
            const durationHours = totalSeconds > 0 ? parseFloat((totalSeconds / 3600).toFixed(1)) : undefined;
            console.log(`✓ Successfully fetched ${playlistId} directly from YouTube`);
            return { id: playlistId, title, description, firstVideoId, durationHours };
          }
        }
      }
      throw new Error('Direct parse failed or empty playlist content');
    } catch (directErr) {
      if (directErr.message.includes('does not exist') || directErr.message.includes('unavailable')) {
        console.warn(`Playlist ${playlistId} is invalid/private on YouTube.`);
        break;
      }
      if (attempt < 2) {
        console.warn(`Direct fetch attempt ${attempt} failed for ${playlistId} (${directErr.message}). Retrying in 1.5s...`);
        await sleep(1500);
      } else {
        console.warn(`Direct fetch failed for ${playlistId} after 2 attempts (${directErr.message}). Trying Invidious fallback...`);
      }
    }
  }

  // 2. Try Invidious API fallback
  try {
    const res = await fetch(`https://inv.nadeko.net/api/v1/playlists/${encodeURIComponent(playlistId)}`, {
      signal: AbortSignal.timeout(8000)
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.videos) && data.videos.length > 0) {
        const firstVideoId = data.videos[0]?.videoId;
        const totalSeconds = data.videos.reduce((acc, v) => acc + (typeof v.lengthSeconds === 'number' ? v.lengthSeconds : 0), 0);
        const durationHours = totalSeconds > 0 ? parseFloat((totalSeconds / 3600).toFixed(1)) : undefined;
        console.log(`✓ Successfully fetched ${playlistId} via Invidious API`);
        return {
          id: playlistId,
          title: data.title || 'Curated Playlist',
          description: data.author || 'YouTube',
          firstVideoId,
          durationHours
        };
      }
    }
    throw new Error('Invidious returned empty or failed');
  } catch (invErr) {
    console.warn(`Invidious failed for ${playlistId} (${invErr.message}). Trying Piped fallback...`);

    // 3. Fallback to Piped Instances
    const PIPED_INSTANCES = [
      'https://api.piped.private.coffee',
      'https://pipedapi.kavin.rocks'
    ];
    for (const instance of PIPED_INSTANCES) {
      try {
        const res = await fetch(`${instance}/playlists/${encodeURIComponent(playlistId)}`, {
          signal: AbortSignal.timeout(5000)
        });
        if (res.ok) {
          const data = await res.json();
          const firstVideoId = data.relatedStreams?.[0]?.url?.split('v=')?.[1]?.split('&')?.[0];
          let totalSeconds = 0;
          if (Array.isArray(data.relatedStreams)) {
            for (const s of data.relatedStreams) {
              if (s.duration) {
                totalSeconds += parseInt(s.duration, 10);
              }
            }
          }
          const durationHours = totalSeconds > 0 ? parseFloat((totalSeconds / 3600).toFixed(1)) : undefined;

          if (firstVideoId) {
            console.log(`✓ Successfully fetched ${playlistId} via Piped API (${instance})`);
            return {
              id: playlistId,
              title: data.name || 'Curated Playlist',
              description: data.uploader || 'YouTube',
              firstVideoId,
              durationHours
            };
          }
        }
      } catch {
        // Try next instance
      }
    }

    console.error(`All APIs failed for playlist ${playlistId}. Using placeholder fallback.`);
    return {
      id: playlistId,
      title: 'Curated Playlist',
      description: 'Educational lectures on YouTube',
      firstVideoId: undefined
    };
  }
};

const main = async () => {
  const inputPath = path.join(__dirname, '../src/data/catalog-input.json');
  const outputPath = path.join(__dirname, '../src/data/catalog.ts');

  if (!fs.existsSync(inputPath)) {
    console.error(`Input file not found at: ${inputPath}`);
    process.exit(1);
  }

  const rawData = fs.readFileSync(inputPath, 'utf8');
  const inputExams = JSON.parse(rawData);

  // Extract all playlist targets
  const playlistMap = new Map();
  const queue = [];

  for (const exam of inputExams) {
    for (const subject of exam.subjects) {
      for (const category of subject.categories) {
        for (const playlistItem of category.playlists) {
          let rawUrlOrId = playlistItem;
          if (playlistItem && typeof playlistItem === 'object') {
            rawUrlOrId = playlistItem.id || playlistItem.url;
          }
          const pId = getPlaylistId(rawUrlOrId);
          if (pId && !playlistMap.has(pId)) {
            playlistMap.set(pId, null);
            queue.push(pId);
          }
        }
      }
    }
  }

  console.log(`Discovered ${queue.length} unique playlist(s) to fetch.`);

  // Fetch sequentially with delay to avoid rate limiting
  const results = {};
  for (let i = 0; i < queue.length; i++) {
    const id = queue[i];
    const meta = await fetchPlaylistMetadata(id);
    results[id] = meta;
    
    if (i < queue.length - 1) {
      console.log(`Waiting 1.5s before fetching next playlist to avoid YouTube rate limiting...`);
      await sleep(1500);
    }
  }

  // Re-build nested structure
  const outputExams = inputExams.map(exam => {
    return {
      ...exam,
      subjects: exam.subjects.map(subject => {
        return {
          ...subject,
          categories: subject.categories.map(category => {
            return {
              ...category,
              playlists: category.playlists.map(playlistItem => {
                let rawUrlOrId = playlistItem;
                let customNotesUrl = undefined;
                let customChannel = category.channel || subject.channel || undefined;
                if (playlistItem && typeof playlistItem === 'object') {
                  rawUrlOrId = playlistItem.id || playlistItem.url;
                  customNotesUrl = playlistItem.notesUrl;
                  if (playlistItem.channel) customChannel = playlistItem.channel;
                }
                const pId = getPlaylistId(rawUrlOrId);
                if (!pId) return null;
                const meta = results[pId];
                const resolvedChannel = customChannel || undefined;
                return {
                  id: pId,
                  title: meta ? meta.title : 'Curated Playlist',
                  description: meta ? meta.description : 'Educational lectures on YouTube',
                  ...(resolvedChannel ? { channel: resolvedChannel } : {}),
                  firstVideoId: meta ? meta.firstVideoId : undefined,
                  notesUrl: customNotesUrl,
                  durationHours: meta ? meta.durationHours : undefined
                };
              }).filter(Boolean)
            };
          })
        };
      })
    };
  });

  const tsContent = `export interface Playlist {
  id: string;
  title: string;
  description: string;
  channel?: string;
  thumbnail?: string;
  firstVideoId?: string;
  notesUrl?: string;
  durationHours?: number;
}

export interface Category {
  id: string;
  title: string;
  playlists: Playlist[];
}

export interface SyllabusLink {
  label: string;
  url: string;
}

export interface Subject {
  id: string;
  title: string;
  comingSoon?: boolean;
  syllabusUrl?: string;
  syllabusLinks?: SyllabusLink[];
  categories: Category[];
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  comingSoon?: boolean;
  syllabusUrl?: string;
  syllabusLinks?: SyllabusLink[];
  subjects: Subject[];
}

export const EXAMS: Exam[] = ${JSON.stringify(outputExams, null, 2)};
`;

  fs.writeFileSync(outputPath, tsContent, 'utf8');
  console.log(`\nCatalog successfully generated and written to ${outputPath}!`);
};

main();
