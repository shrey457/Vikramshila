import { isValidPlaylistId, isValidYouTubeId, sanitizeHttpUrl } from './helpers';

export interface YTVideo {
  id: string;
  title: string;
  thumbnail: string;
  duration?: string;
}

export interface YTPlaylist {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  uploader: string;
  videos: YTVideo[];
}

const PROXIES = [
  (url: string) => `https://proxy.corsfix.com/?url=${encodeURIComponent(url)}`,
  (url: string) => `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
  (url: string) => `https://api.codetabs.com/v1/proxy/?quest=${encodeURIComponent(url)}`,
];

const INVIDIOUS_INSTANCES = [
  'https://inv.nadeko.net',
];

// Fallback APIs
const PIPED_INSTANCES = [
  'https://api.piped.private.coffee',
  'https://pipedapi.kavin.rocks',
];

export const getPlaylistId = (url: string): string | null => {
  if (!url) return null;
  const trimmed = url.trim();
  if (isValidPlaylistId(trimmed) && /^(PL|UU|LL|FL|OLAK5uy_|RD)/.test(trimmed)) {
    return trimmed;
  }
  try {
    const urlObj = new URL(trimmed.includes('://') ? trimmed : `https://${trimmed}`);
    const listParam = urlObj.searchParams.get('list');
    return isValidPlaylistId(listParam ?? undefined) ? listParam : null;
  } catch {
    const match = trimmed.match(/[&?]list=([a-zA-Z0-9_-]{10,128})/i);
    return match && isValidPlaylistId(match[1]) ? match[1] : null;
  }
};

/**
 * Extracts a balanced JSON object assigned to ytInitialData in YouTube HTML,
 * avoiding regex failures when strings inside the JSON contain `};`.
 */
const extractYtInitialData = (html: string): Record<string, unknown> | null => {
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
          return JSON.parse(html.slice(startIndex, i + 1)) as Record<string, unknown>;
        } catch {
          return null;
        }
      }
    }
  }
  return null;
};

const findKey = (obj: unknown, key: string): unknown => {
  if (obj !== null && typeof obj === 'object') {
    const record = obj as Record<string, unknown>;
    if (record[key] !== undefined) return record[key];
    for (const k in record) {
      if (k !== '__proto__' && Object.prototype.hasOwnProperty.call(record, k)) {
        const result = findKey(record[k], key);
        if (result !== undefined) return result;
      }
    }
  }
  return undefined;
};

const findAllKeys = (obj: unknown, key: string, acc: unknown[] = []): unknown[] => {
  if (obj !== null && typeof obj === 'object') {
    const record = obj as Record<string, unknown>;
    if (record[key] !== undefined) acc.push(record[key]);
    for (const k in record) {
      if (k !== '__proto__' && Object.prototype.hasOwnProperty.call(record, k)) {
        findAllKeys(record[k], key, acc);
      }
    }
  }
  return acc;
};

const scrapeDirectly = async (playlistId: string): Promise<YTPlaylist> => {
  const targetUrl = `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}&hl=en`;
  let html = '';

  for (const proxyFn of PROXIES) {
    try {
      const proxyUrl = proxyFn(targetUrl);
      const response = await fetch(proxyUrl, {
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) throw new Error(`Proxy status ${response.status}`);
      const text = await response.text();
      try {
        const data = JSON.parse(text) as { contents?: string };
        html = typeof data.contents === 'string' ? data.contents : text;
      } catch {
        html = text;
      }
      if (html && html.includes('ytInitialData')) break;
    } catch (e) {
      console.warn('Scraper: Proxy failed', e);
    }
  }

  if (!html) throw new Error('Could not reach YouTube. Check your internet or try again.');

  try {
    const data = extractYtInitialData(html);
    if (!data) throw new Error('Could not find playlist data in page source.');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const metadata = (findKey(data, 'playlistHeaderRenderer') || findKey(data, 'c4TabbedHeaderRenderer')) as any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const microformat = findKey(data, 'microformatDataRenderer') as any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sidebarPrimary = findKey(data, 'playlistSidebarPrimaryInfoRenderer') as any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sidebarSecondary = findKey(data, 'playlistSidebarSecondaryInfoRenderer') as any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const playlistVideoList = findKey(data, 'playlistVideoListRenderer') as any;
    const contents = playlistVideoList?.contents;

    const videos: YTVideo[] = [];
    const seenIds = new Set<string>();

    if (Array.isArray(contents)) {
      for (const item of contents) {
        const v = item?.playlistVideoRenderer;
        if (!v || !isValidYouTubeId(v.videoId) || seenIds.has(v.videoId)) continue;
        seenIds.add(v.videoId);
        const safeThumb =
          sanitizeHttpUrl(v.thumbnail?.thumbnails?.[0]?.url) ||
          `https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg`;
        videos.push({
          id: v.videoId,
          title: v.title?.runs?.[0]?.text || v.title?.simpleText || 'Untitled Video',
          thumbnail: safeThumb,
          duration: v.lengthText?.simpleText || '',
        });
      }
    }

    // YouTube's newer playlist markup uses lockupViewModel
    if (videos.length === 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const lockups = findAllKeys(data, 'lockupViewModel') as any[];
      for (const lockup of lockups) {
        const videoId = lockup?.contentId;
        if (!isValidYouTubeId(videoId) || seenIds.has(videoId)) continue;
        seenIds.add(videoId);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const badge = findKey(lockup?.contentImage, 'thumbnailBadgeViewModel') as any;
        videos.push({
          id: videoId,
          title: lockup?.metadata?.lockupMetadataViewModel?.title?.content || 'Untitled Video',
          thumbnail: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
          duration: typeof badge?.text === 'string' ? badge.text : '',
        });
      }
    }

    if (videos.length === 0) {
      throw new Error('Playlist is empty, private, or could not be parsed.');
    }

    const title =
      sidebarPrimary?.title?.runs?.[0]?.text ||
      sidebarPrimary?.title?.simpleText ||
      microformat?.title ||
      metadata?.title?.simpleText ||
      metadata?.title?.runs?.[0]?.text ||
      'Custom Course';

    const uploader =
      sidebarSecondary?.videoOwnerRenderer?.title?.runs?.[0]?.text ||
      sidebarSecondary?.videoOwnerRenderer?.title?.simpleText ||
      metadata?.ownerText?.runs?.[0]?.text ||
      metadata?.ownerText?.simpleText ||
      'YouTube';

    const headerThumb = sanitizeHttpUrl(
      metadata?.playlistHeaderBanner?.heroPlaylistThumbnailRenderer?.thumbnail?.thumbnails?.[0]?.url
    );

    return {
      id: playlistId,
      title,
      description: '',
      thumbnail: headerThumb || videos[0].thumbnail,
      uploader,
      videos,
    };
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Unknown parsing error';
    throw new Error(`Parsing Error: ${message}`, { cause: e });
  }
};

const fetchFromAPI = async (playlistId: string): Promise<YTPlaylist> => {
  for (const instance of PIPED_INSTANCES) {
    try {
      const response = await fetch(`${instance}/playlists/${encodeURIComponent(playlistId)}`, {
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) continue;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = (await response.json()) as any;
      if (!Array.isArray(data?.relatedStreams) || data.relatedStreams.length === 0) continue;

      const videos: YTVideo[] = data.relatedStreams
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((s: any): YTVideo | null => {
          const videoId = s?.url?.split('v=')[1]?.split('&')[0] || '';
          if (!isValidYouTubeId(videoId)) return null;
          return {
            id: videoId,
            title: s.title || 'Untitled Video',
            thumbnail: sanitizeHttpUrl(s.thumbnail) || `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
            duration: s.duration != null ? s.duration.toString() : '',
          };
        })
        .filter((v: YTVideo | null): v is YTVideo => v !== null);

      if (videos.length === 0) continue;

      return {
        id: playlistId,
        title: data.name || 'Custom Course',
        description: data.description || '',
        thumbnail: sanitizeHttpUrl(data.thumbnailUrl) || videos[0].thumbnail,
        uploader: data.uploader || 'YouTube',
        videos,
      };
    } catch {
      /* ignore and try next instance */
    }
  }
  throw new Error('Fallback APIs also failed.');
};

const fetchFromInvidious = async (playlistId: string): Promise<YTPlaylist> => {
  let lastError: unknown;
  for (const instance of INVIDIOUS_INSTANCES) {
    try {
      const firstRes = await fetch(
        `${instance}/api/v1/playlists/${encodeURIComponent(playlistId)}`,
        { signal: AbortSignal.timeout(8000) }
      );
      if (!firstRes.ok) {
        throw new Error(`Invidious status ${firstRes.status}`);
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const firstData = (await firstRes.json()) as any;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let allRawVideos: any[] = Array.isArray(firstData?.videos) ? firstData.videos : [];
      const expectedTotal = typeof firstData?.videoCount === 'number' ? firstData.videoCount : allRawVideos.length;

      // Invidious returns up to 100 videos per page; fetch additional pages if needed
      let page = 2;
      while (allRawVideos.length < expectedTotal && page <= 10) {
        const pageRes = await fetch(
          `${instance}/api/v1/playlists/${encodeURIComponent(playlistId)}?page=${page}`,
          { signal: AbortSignal.timeout(8000) }
        );
        if (!pageRes.ok) break;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const pageData = (await pageRes.json()) as any;
        if (!Array.isArray(pageData?.videos) || pageData.videos.length === 0) break;
        allRawVideos = allRawVideos.concat(pageData.videos);
        page++;
      }

      const videos: YTVideo[] = allRawVideos
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((v: any): YTVideo | null => {
          const videoId = v?.videoId || '';
          if (!isValidYouTubeId(videoId)) return null;
          return {
            id: videoId,
            title: v.title || 'Untitled Video',
            thumbnail: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
            duration: typeof v.lengthSeconds === 'number' ? String(v.lengthSeconds) : '',
          };
        })
        .filter((v): v is YTVideo => v !== null);

      if (videos.length === 0) {
        throw new Error('Playlist is empty or private.');
      }

      return {
        id: playlistId,
        title: firstData.title || 'Custom Course',
        description: firstData.description || '',
        thumbnail: sanitizeHttpUrl(firstData.playlistThumbnail) || videos[0].thumbnail,
        uploader: firstData.author || 'YouTube',
        videos,
      };
    } catch (err) {
      lastError = err;
    }
  }
  throw new Error('Invidious API failed.', { cause: lastError });
};

const fetchFromVercelApi = async (playlistId: string): Promise<YTPlaylist> => {
  if (import.meta.env.BASE_URL !== '/') {
    throw new Error('Serverless endpoint only active on root deployments');
  }
  const res = await fetch(`/api/playlist?id=${encodeURIComponent(playlistId)}`, {
    signal: AbortSignal.timeout(8000),
  });
  const contentType = res.headers.get('content-type') || '';
  if (!res.ok || !contentType.includes('application/json')) {
    throw new Error(`API status ${res.status}`);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = (await res.json()) as any;
  if (!Array.isArray(data?.videos) || data.videos.length === 0) {
    throw new Error('Empty playlist from API');
  }
  return data as YTPlaylist;
};

export const fetchPlaylist = async (playlistId: string): Promise<YTPlaylist> => {
  if (!isValidPlaylistId(playlistId)) {
    throw new Error('Invalid YouTube playlist ID.');
  }

  try {
    return await fetchFromVercelApi(playlistId);
  } catch {
    // Expected on GitHub Pages / local static preview; continue to Invidious & scraper
  }

  try {
    return await fetchFromInvidious(playlistId);
  } catch (invError) {
    console.warn('Invidious failed, trying direct scraper...', invError);
    try {
      return await scrapeDirectly(playlistId);
    } catch (scrapeError: unknown) {
      console.warn('Scraper failed, trying Piped API fallback...', scrapeError);
      try {
        return await fetchFromAPI(playlistId);
      } catch (apiError: unknown) {
        const scrapeMsg = scrapeError instanceof Error ? scrapeError.message : 'Unknown error';
        const apiMsg = apiError instanceof Error ? apiError.message : 'Unknown error';
        throw new Error(`All methods failed. Scraping: ${scrapeMsg} | Piped: ${apiMsg}`, { cause: apiError });
      }
    }
  }
};
