import { EXAMS, type Exam, type Subject } from '../data/catalog';

export const getSubjectChannels = (subject: Subject): string[] => {
  if (subject.comingSoon) return [];
  const channels = new Set<string>();
  for (const cat of subject.categories) {
    for (const pl of cat.playlists) {
      if (pl.channel) channels.add(pl.channel);
    }
  }
  return Array.from(channels);
};

export const getExamChannels = (exam: Exam): string[] => {
  if (exam.comingSoon) return [];
  const channels = new Set<string>();
  for (const sub of exam.subjects) {
    for (const ch of getSubjectChannels(sub)) {
      channels.add(ch);
    }
  }
  return Array.from(channels);
};

export const getSubjectPlaylistCount = (subject: Subject, channel?: string): number => {
  if (subject.comingSoon) return 0;
  return subject.categories.reduce(
    (acc, cat) =>
      acc + (channel ? cat.playlists.filter((p) => p.channel === channel).length : cat.playlists.length),
    0
  );
};

export const isSubjectComingSoon = (subject: Subject): boolean =>
  Boolean(subject.comingSoon) || getSubjectPlaylistCount(subject) === 0;

export const getExamPlaylistCount = (exam: Exam): number => {
  if (exam.comingSoon) return 0;
  return exam.subjects.reduce((acc, sub) => acc + getSubjectPlaylistCount(sub), 0);
};

export const isExamComingSoon = (exam: Exam): boolean =>
  Boolean(exam.comingSoon) || exam.subjects.every(isSubjectComingSoon);

export const sanitizeHttpUrl = (url?: string): string | undefined => {
  if (!url || typeof url !== 'string') return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
  } catch {
    return undefined;
  }
  return undefined;
};

export const isValidYouTubeId = (id?: string): id is string =>
  typeof id === 'string' && /^[a-zA-Z0-9_-]{11}$/.test(id);

export const isValidPlaylistId = (id?: string): id is string =>
  typeof id === 'string' && /^[a-zA-Z0-9_-]{10,128}$/.test(id);

export const getExamShortName = (examId?: string): string => {
  if (!examId) return '';
  if (examId === 'jee') return 'JEE';
  if (examId === 'neet') return 'NEET';
  if (examId === 'cat') return 'CAT';
  if (examId === 'upsc') return 'UPSC';
  if (examId === 'gate') return 'GATE';
  if (examId === 'boards') return 'Boards';
  if (examId === '__other__') return 'Other';
  
  const exam = EXAMS.find(e => e.id === examId);
  return exam ? exam.title : examId.toUpperCase();
};
export const parseDurationToSeconds = (durationStr?: string | number): number => {
  if (durationStr === undefined || durationStr === null) return 0;
  if (typeof durationStr === 'number') {
    return Number.isFinite(durationStr) && durationStr > 0 ? durationStr : 0;
  }
  
  const str = durationStr.toString().trim();
  if (!str) return 0;
  
  // If it's a pure number of seconds (e.g. "615")
  if (/^\d+$/.test(str)) {
    return parseInt(str, 10);
  }
  
  // If it's in standard HH:MM:SS or MM:SS format
  const parts = str.split(':').map(p => parseInt(p, 10));
  if (parts.some(isNaN)) return 0;
  
  if (parts.length === 2) {
    // MM:SS
    return parts[0] * 60 + parts[1];
  } else if (parts.length === 3) {
    // HH:MM:SS
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  
  return 0;
};

export const getPlaylistDurationHours = (videos?: { duration?: string | number }[]): number => {
  if (!videos || !videos.length) return 0;
  const totalSeconds = videos.reduce((acc, video) => acc + parseDurationToSeconds(video.duration), 0);
  return parseFloat((totalSeconds / 3600).toFixed(1));
};
