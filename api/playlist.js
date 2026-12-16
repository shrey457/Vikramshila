const isValidPlaylistId = (id) =>
  typeof id === 'string' && /^[a-zA-Z0-9_-]{10,128}$/.test(id);

const isValidYouTubeId = (id) =>
  typeof id === 'string' && /^[a-zA-Z0-9_-]{11}$/.test(id);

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

const findKey = (obj, key) => {
  if (obj !== null && typeof obj === 'object') {
    if (obj[key] !== undefined) return obj[key];
    for (const k in obj) {
      if (k !== '__proto__' && Object.prototype.hasOwnProperty.call(obj, k)) {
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

export default async function handler(req, res) {
  const playlistId = Array.isArray(req.query?.id) ? req.query.id[0] : req.query?.id;
  if (!isValidPlaylistId(playlistId)) {
    return res.status(400).json({ error: 'Invalid playlist ID' });
  }

  try {
    const response = await fetch(
      `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}&hl=en`,
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!response.ok) {
      return res.status(502).json({ error: `YouTube returned status ${response.status}` });
    }

    const html = await response.text();
    const data = extractYtInitialData(html);
    if (!data) {
      return res.status(502).json({ error: 'Could not find playlist data in YouTube response' });
    }

    const metadata = findKey(data, 'playlistHeaderRenderer') || findKey(data, 'c4TabbedHeaderRenderer');
    const microformat = findKey(data, 'microformatDataRenderer');
    const sidebarPrimary = findKey(data, 'playlistSidebarPrimaryInfoRenderer');
    const sidebarSecondary = findKey(data, 'playlistSidebarSecondaryInfoRenderer');
    const playlistVideoList = findKey(data, 'playlistVideoListRenderer');
    const contents = playlistVideoList?.contents;

    const videos = [];
    const seenIds = new Set();

    if (Array.isArray(contents)) {
      for (const item of contents) {
        const v = item?.playlistVideoRenderer;
        if (!v || !isValidYouTubeId(v.videoId) || seenIds.has(v.videoId)) continue;
        seenIds.add(v.videoId);
        videos.push({
          id: v.videoId,
          title: v.title?.runs?.[0]?.text || v.title?.simpleText || 'Untitled Video',
          thumbnail: `https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg`,
          duration: v.lengthText?.simpleText || '',
        });
      }
    }

    // YouTube's newer playlist markup uses lockupViewModel instead of playlistVideoListRenderer
    if (videos.length === 0) {
      const lockups = findAllKeys(data, 'lockupViewModel');
      for (const lockup of lockups) {
        const videoId = lockup?.contentId;
        if (!isValidYouTubeId(videoId) || seenIds.has(videoId)) continue;
        seenIds.add(videoId);
        const title =
          lockup?.metadata?.lockupMetadataViewModel?.title?.content ||
          'Untitled Video';
        const badge = findKey(lockup?.contentImage, 'thumbnailBadgeViewModel');
        videos.push({
          id: videoId,
          title,
          thumbnail: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
          duration: typeof badge?.text === 'string' ? badge.text : '',
        });
      }
    }

    if (videos.length === 0) {
      return res.status(404).json({ error: 'Playlist is empty or private' });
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

    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({
      id: playlistId,
      title,
      description: '',
      thumbnail: videos[0].thumbnail,
      uploader,
      videos,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to fetch playlist';
    return res.status(502).json({ error: message });
  }
}
