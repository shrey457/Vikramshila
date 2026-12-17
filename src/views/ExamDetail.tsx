import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Stack,
  Grid,
  IconButton,
  Chip,
  CardActionArea,
  LinearProgress,
  Tooltip,
  Snackbar,
  Alert,
} from '@mui/material';
import { useParams, Link, useNavigate, useSearchParams } from 'react-router-dom';
import { EXAMS, type Playlist, type SyllabusLink } from '../data/catalog';
import { useStore } from '../store/useStore';
import {
  PlayArrow,
  BookmarkAdd,
  BookmarkRemove,
  ArrowBack,
  School,
  Description,
  OpenInNew,
  Schedule,
  Bolt,
  Science,
  Functions,
  Calculate,
  MenuBook,
  Insights,
  Biotech,
  Code,
  Memory,
  Build,
  Architecture,
  Public,
  Gavel,
  AccountBalance,
  Psychology,
  ElectricalServices,
  Sensors,
  Factory,
} from '@mui/icons-material';
import { fetchPlaylist } from '../utils/youtube';
import { getExamChannels, getPlaylistDurationHours, getSubjectChannels, getSubjectPlaylistCount, isExamComingSoon, isSubjectComingSoon, isValidYouTubeId, sanitizeHttpUrl } from '../utils/helpers';
import { usePageSeo } from '../utils/seo';

const getSubjectIcon = (subjectId: string) => {
  const iconProps = { sx: { fontSize: 40 } };
  switch (subjectId) {
    case 'physics':
      return <Bolt {...iconProps} />;
    case 'chemistry':
      return <Science {...iconProps} />;
    case 'maths':
      return <Functions {...iconProps} />;
    case 'quants':
      return <Calculate {...iconProps} />;
    case 'varc':
    case 'english':
      return <MenuBook {...iconProps} />;
    case 'dilr':
      return <Insights {...iconProps} />;
    case 'biology':
      return <Biotech {...iconProps} />;
    case 'cse':
      return <Code {...iconProps} />;
    case 'da':
      return <Psychology {...iconProps} />;
    case 'ece':
      return <Memory {...iconProps} />;
    case 'ee':
      return <ElectricalServices {...iconProps} />;
    case 'mech':
      return <Build {...iconProps} />;
    case 'civil':
      return <Architecture {...iconProps} />;
    case 'in':
      return <Sensors {...iconProps} />;
    case 'ch':
      return <Factory {...iconProps} />;
    case 'bt':
      return <Biotech {...iconProps} />;
    case 'gs1':
      return <Public {...iconProps} />;
    case 'gs2':
      return <Gavel {...iconProps} />;
    case 'gs3':
      return <AccountBalance {...iconProps} />;
    default:
      return <School {...iconProps} />;
  }
};

const ExamDetail = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const exam = EXAMS.find((e) => e.id === examId);
  
  const { enrollCourse, unenrollCourse, isEnrolled, preferredExam, setPreferredExam, enrolledCourses, progress } = useStore();
  const selectedSubjectId = searchParams.get('subject');
  const channelParam = searchParams.get('channel');
  const [loadingPlaylists, setLoadingPlaylists] = useState<Record<string, boolean>>({});
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (exam && preferredExam !== exam.id) {
      setPreferredExam(exam.id);
    }
  }, [exam, preferredExam, setPreferredExam]);

  const setSelectedSubjectId = (subjectId: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (subjectId) {
      next.set('subject', subjectId);
    } else {
      next.delete('subject');
    }
    setSearchParams(next);
  };

  const setSelectedChannel = (channel: string) => {
    const next = new URLSearchParams(searchParams);
    if (channel) {
      next.set('channel', channel);
    } else {
      next.set('channel', 'all');
    }
    setSearchParams(next);
  };

  const selectedSubject = exam?.subjects.find(s => s.id === selectedSubjectId);

  const collectSafeSyllabusLinks = (
    primary?: { syllabusUrl?: string; syllabusLinks?: SyllabusLink[] },
    fallback?: { syllabusUrl?: string; syllabusLinks?: SyllabusLink[] }
  ): SyllabusLink[] => {
    const rawLinks: SyllabusLink[] = [];
    const source = primary?.syllabusLinks?.length || primary?.syllabusUrl ? primary : fallback;
    if (!source) return rawLinks;
    if (source.syllabusLinks) {
      for (const item of source.syllabusLinks) {
        const safeUrl = sanitizeHttpUrl(item.url);
        if (safeUrl) rawLinks.push({ label: item.label, url: safeUrl });
      }
    }
    const singleSafeUrl = sanitizeHttpUrl(source.syllabusUrl);
    if (singleSafeUrl && !rawLinks.some((item) => item.url === singleSafeUrl)) {
      rawLinks.push({ label: 'Official Syllabus PDF', url: singleSafeUrl });
    }
    return rawLinks;
  };

  const examSyllabusLinks = collectSafeSyllabusLinks(exam);
  const subjectSyllabusLinks = selectedSubject
    ? collectSafeSyllabusLinks(selectedSubject, exam)
    : [];

  const renderSyllabusButtons = (links: SyllabusLink[]) => {
    if (links.length === 0) return null;
    return (
      <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1 }}>
        {links.map((item) => (
          <Button
            key={item.url}
            variant="outlined"
            color="primary"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<Description />}
            endIcon={<OpenInNew sx={{ fontSize: 16 }} />}
            sx={{ borderRadius: 2.5, fontWeight: 700, whiteSpace: 'nowrap' }}
          >
            {item.label}
          </Button>
        ))}
      </Stack>
    );
  };

  usePageSeo({
    title: exam
      ? `${selectedSubject ? `${selectedSubject.title} - ` : ''}${exam.title} Courses | Vikramshila`
      : 'Exam Not Found | Vikramshila',
    description: exam
      ? `${exam.title}: ${exam.description} Explore structured, distraction-free YouTube playlists and track your progress on Vikramshila.`
      : 'The requested exam module could not be found on Vikramshila.',
    path: exam ? `/exam/${exam.id}` : '/',
  });

  if (!exam) {
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom>Exam not found</Typography>
        <Button component={Link} to="/" sx={{ mt: 2 }}>Go Home</Button>
      </Container>
    );
  }

  const handleEnroll = async (playlist: Playlist, subjectTitle: string) => {
    const data = await fetchPlaylist(playlist.id);
    enrollCourse({
      playlistId: data.id,
      title: data.title || playlist.title,
      description: data.description || playlist.description,
      thumbnail: data.thumbnail,
      videos: data.videos,
      exam: exam.id,
      subject: subjectTitle,
      notesUrl: sanitizeHttpUrl(playlist.notesUrl),
    });
  };

  const handleWatchNow = async (playlist: Playlist, subjectTitle: string) => {
    const existing = enrolledCourses.find(c => c.playlistId === playlist.id);
    if (existing && existing.videos.length > 0) {
      navigate(`/course/${playlist.id}`);
      return;
    }

    setLoadingPlaylists((prev) => ({ ...prev, [playlist.id]: true }));
    try {
      await handleEnroll(playlist, subjectTitle);
      navigate(`/course/${playlist.id}`);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to load playlist videos.';
      setErrorMessage(`Could not load "${playlist.title}": ${msg}`);
    } finally {
      setLoadingPlaylists((prev) => ({ ...prev, [playlist.id]: false }));
    }
  };

  const handleBookmarkToggle = async (playlist: Playlist, subjectTitle: string) => {
    if (isEnrolled(playlist.id)) {
      unenrollCourse(playlist.id);
      return;
    }

    setLoadingPlaylists((prev) => ({ ...prev, [playlist.id]: true }));
    try {
      await handleEnroll(playlist, subjectTitle);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to load playlist videos.';
      setErrorMessage(`Could not bookmark "${playlist.title}": ${msg}`);
    } finally {
      setLoadingPlaylists((prev) => ({ ...prev, [playlist.id]: false }));
    }
  };

  const examComingSoon = isExamComingSoon(exam);
  const examChannels = getExamChannels(exam);
  const subjectChannels = selectedSubject ? getSubjectChannels(selectedSubject) : [];
  const availableChannels = selectedSubject ? subjectChannels : examChannels;
  const defaultChannel = availableChannels[0] || '';
  const activeChannel =
    channelParam === 'all'
      ? ''
      : channelParam && availableChannels.includes(channelParam)
        ? channelParam
        : defaultChannel;

  const renderChannelSelector = (channels: string[]) => {
    if (channels.length === 0) return null;
    return (
      <Stack direction="row" useFlexGap sx={{ mb: 4, flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mr: 0.5 }}>
          Channel:
        </Typography>
        {channels.map((channel) => (
          <Chip
            key={channel}
            label={channel}
            onClick={() => setSelectedChannel(channel)}
            color={activeChannel === channel ? 'primary' : 'default'}
            variant={activeChannel === channel ? 'filled' : 'outlined'}
            sx={{ fontWeight: 600, borderRadius: 2 }}
          />
        ))}
        {channels.length > 1 && (
          <Chip
            label="All Channels"
            onClick={() => setSelectedChannel('')}
            color={activeChannel === '' ? 'primary' : 'default'}
            variant={activeChannel === '' ? 'filled' : 'outlined'}
            sx={{ fontWeight: 600, borderRadius: 2 }}
          />
        )}
      </Stack>
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Exam Header */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 800 }}>
          {exam.title}
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, fontWeight: 400 }}>
          {exam.description}
        </Typography>
        {selectedSubjectId === null && examSyllabusLinks.length > 0 && (
          <Box sx={{ mt: 2 }}>
            {renderSyllabusButtons(examSyllabusLinks)}
          </Box>
        )}
      </Box>

      {selectedSubjectId === null || !selectedSubject ? (
        /* ─── SUBJECTS LIST VIEW ─── */
        <Box>
          {examComingSoon && (
            <Alert
              severity="info"
              icon={<Schedule />}
              sx={{
                mb: 4,
                borderRadius: 3,
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' },
                '& .MuiAlert-action': {
                  pl: { xs: 0, sm: 2 },
                  pt: { xs: 1, sm: 0.5 },
                  ml: { xs: 0, sm: 'auto' },
                },
              }}
              action={
                <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                  <Button color="inherit" size="small" onClick={() => navigate('/exam/jee?subject=physics')} sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                    JEE Physics
                  </Button>
                  <Button color="inherit" size="small" onClick={() => navigate('/dashboard')} sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                    Import Playlist
                  </Button>
                </Stack>
              }
            >
              Curated playlists for <strong>{exam.title}</strong> are <strong>Coming Soon</strong>. Meanwhile, you can import any custom YouTube playlist in My Courses!
            </Alert>
          )}
          <Typography variant="h4" sx={{ fontWeight: 800, mb: examChannels.length > 0 ? 2.5 : 4, borderLeft: 4, borderColor: 'primary.main', pl: 2 }}>
            {exam.id === 'gate' ? 'Domains' : 'Subjects'}
          </Typography>
          {renderChannelSelector(examChannels)}
          <Grid container spacing={4}>
            {exam.subjects.map((subject) => {
              const totalPlaylists = getSubjectPlaylistCount(subject, activeChannel || undefined);
              const subjectComingSoon = isSubjectComingSoon(subject);

              return (
                <Grid key={subject.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card
                    sx={{
                      borderRadius: 5,
                      height: '100%',
                      border: 1,
                      borderColor: 'divider',
                      bgcolor: 'background.paper',
                      backgroundImage: 'none',
                      opacity: subjectComingSoon ? 0.85 : 1,
                      transition: 'transform 0.2s, border-color 0.2s, box-shadow 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        borderColor: 'primary.main',
                        boxShadow: '0 8px 24px rgba(99,102,241,0.1)'
                      }
                    }}
                    elevation={0}
                  >
                    <CardActionArea
                      onClick={() => setSelectedSubjectId(subject.id)}
                      sx={{ height: '100%', p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}
                    >
                      <Box
                        sx={{
                          mb: 2,
                          display: 'inline-flex',
                          p: 2.5,
                          borderRadius: 4,
                          bgcolor: subjectComingSoon ? 'action.hover' : 'rgba(99, 102, 241, 0.05)',
                          color: subjectComingSoon ? 'text.secondary' : 'primary.main',
                          border: '1px solid',
                          borderColor: subjectComingSoon ? 'divider' : 'rgba(99, 102, 241, 0.1)'
                        }}
                      >
                        {subjectComingSoon ? <Schedule sx={{ fontSize: 40 }} /> : getSubjectIcon(subject.id)}
                      </Box>
                      <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                        {subject.title}
                      </Typography>
                      {subjectComingSoon ? (
                        <Stack spacing={0.75} sx={{ alignItems: 'center' }}>
                          <Chip
                            label="Coming Soon"
                            size="small"
                            variant="outlined"
                            sx={{ fontWeight: 700, fontSize: '0.75rem', borderRadius: 1.5 }}
                          />
                          {subject.categories.length > 0 && (
                            <Typography variant="caption" color="text.secondary">
                              {subject.categories.length} syllabus subjects planned
                            </Typography>
                          )}
                        </Stack>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          {totalPlaylists} learning module{totalPlaylists !== 1 ? 's' : ''} available
                        </Typography>
                      )}
                    </CardActionArea>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      ) : (
        /* ─── SELECTED SUBJECT VIEW (WITH CATEGORIES & PLAYLISTS) ─── */
        <Box>
          <Box sx={{ mb: 4 }}>
            <Button
              startIcon={<ArrowBack />}
              onClick={() => setSelectedSubjectId(null)}
              sx={{ fontWeight: 700, borderRadius: 2 }}
            >
              {exam.id === 'gate' ? 'Back to Domains' : 'Back to Subjects'}
            </Button>
          </Box>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            useFlexGap
            sx={{
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' },
              gap: 2,
              mb: subjectChannels.length > 0 ? 2.5 : 4,
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 800, borderLeft: 4, borderColor: 'primary.main', pl: 2 }}>
              {selectedSubject.title}
            </Typography>
            {renderSyllabusButtons(subjectSyllabusLinks)}
          </Stack>

          {!isSubjectComingSoon(selectedSubject) && renderChannelSelector(subjectChannels)}

          {isSubjectComingSoon(selectedSubject) || selectedSubject.categories.length === 0 || selectedSubject.categories.every(cat => cat.playlists.length === 0) ? (
            <Box sx={{ textAlign: 'center', py: 8, px: 3, border: '1px dashed', borderColor: 'divider', borderRadius: 4, bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }}>
              <Schedule sx={{ fontSize: 52, color: 'primary.main', mb: 2, opacity: 0.85 }} />
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                Coming Soon
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 520, mx: 'auto', mb: 3 }}>
                Curated {selectedSubject.title} courses for {exam.title} are on the way. You can import any public YouTube playlist into My Courses right now!
              </Typography>
              {selectedSubject.categories.length > 0 && (
                <Box sx={{ maxWidth: 720, mx: 'auto', mb: 4 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', mb: 1.5 }}>
                    Planned Subjects ({selectedSubject.categories.length})
                  </Typography>
                  <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
                    {selectedSubject.categories.map((cat) => (
                      <Chip
                        key={cat.id}
                        label={cat.title}
                        size="small"
                        variant="outlined"
                        sx={{ borderRadius: 2, fontWeight: 600 }}
                      />
                    ))}
                  </Stack>
                </Box>
              )}
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center' }}>
                <Button variant="outlined" onClick={() => setSelectedSubjectId(null)} sx={{ borderRadius: 3 }}>
                  {exam.id === 'gate' ? 'Back to Domains' : 'Back to Subjects'}
                </Button>
                <Button variant="contained" disableElevation onClick={() => navigate('/dashboard')} sx={{ borderRadius: 3 }}>
                  Import Custom Playlist
                </Button>
              </Stack>
            </Box>
          ) : (
            selectedSubject.categories.map((category) => {
              const filteredPlaylists = activeChannel
                ? category.playlists.filter(p => p.channel === activeChannel)
                : category.playlists;
              if (filteredPlaylists.length === 0) return null;

              return (
                <Box key={category.id} sx={{ mb: 6 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      fontSize: '0.85rem',
                      letterSpacing: '0.08em',
                      color: 'text.secondary',
                      mb: 2.5
                    }}
                  >
                    {category.title}
                  </Typography>
                  <Grid container spacing={4}>
                    {filteredPlaylists.map((playlist) => {
                      const enrolled = isEnrolled(playlist.id);
                      const safeNotesUrl = sanitizeHttpUrl(playlist.notesUrl);
                      const safeThumbUrl = sanitizeHttpUrl(playlist.thumbnail);

                      return (
                        <Grid key={playlist.id} size={{ xs: 12, sm: 6, md: 4 }}>
                          <Card
                            sx={{
                              borderRadius: 5,
                              height: '100%',
                              display: 'flex',
                              flexDirection: 'column',
                              border: 1,
                              borderColor: 'divider',
                              bgcolor: 'background.paper',
                              backgroundImage: 'none',
                              transition: 'transform 0.2s',
                              '&:hover': {
                                transform: 'translateY(-4px)'
                              }
                            }}
                            elevation={0}
                          >
                            {/* Playlist Thumbnail */}
                            <Box sx={{ position: 'relative', width: '100%', pt: '56.25%', borderBottom: 1, borderColor: 'divider', overflow: 'hidden', bgcolor: 'action.hover' }}>
                              {isValidYouTubeId(playlist.firstVideoId) ? (
                                <Box
                                  component="img"
                                  alt={playlist.title}
                                  src={`https://i.ytimg.com/vi/${playlist.firstVideoId}/hqdefault.jpg`}
                                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `https://i.ytimg.com/vi/${playlist.firstVideoId}/mqdefault.jpg`; }}
                                  sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                              ) : safeThumbUrl ? (
                                <Box
                                  component="img"
                                  alt={playlist.title}
                                  src={safeThumbUrl}
                                  sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                              ) : (
                                <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)', gap: 1 }}>
                                  <PlayArrow sx={{ fontSize: 40, color: 'white', opacity: 0.8 }} />
                                  <Typography variant="caption" sx={{ color: 'white', fontWeight: 700, letterSpacing: 1 }}>
                                    {selectedSubject.title.toUpperCase()}
                                  </Typography>
                                </Box>
                              )}
                            </Box>

                            <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
                              <Stack direction="row" useFlexGap sx={{ mb: 1.5, flexWrap: 'wrap', gap: 0.75 }}>
                                <Chip
                                  label={exam.title}
                                  size="small"
                                  sx={{
                                    height: 20,
                                    fontSize: '0.65rem',
                                    fontWeight: 700,
                                    bgcolor: 'primary.main',
                                    color: 'primary.contrastText',
                                    borderRadius: 1,
                                    '& .MuiChip-label': { px: 1 }
                                  }}
                                />
                                <Chip
                                  label={selectedSubject.title}
                                  size="small"
                                  sx={{
                                    height: 20,
                                    fontSize: '0.65rem',
                                    fontWeight: 600,
                                    bgcolor: 'action.selected',
                                    color: 'text.secondary',
                                    borderRadius: 1,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    '& .MuiChip-label': { px: 1 }
                                  }}
                                />
                                {playlist.channel && (
                                  <Chip
                                    label={playlist.channel}
                                    size="small"
                                    color="secondary"
                                    variant="outlined"
                                    sx={{
                                      height: 20,
                                      fontSize: '0.65rem',
                                      fontWeight: 700,
                                      borderRadius: 1,
                                      '& .MuiChip-label': { px: 1 }
                                    }}
                                  />
                                )}
                              </Stack>
                              
                              <Typography
                                variant="h6"
                                sx={{
                                  fontWeight: 700,
                                  WebkitLineClamp: 2,
                                  display: '-webkit-box',
                                  overflow: 'hidden',
                                  WebkitBoxOrient: 'vertical',
                                  minHeight: '2.8em',
                                  lineHeight: 1.4,
                                  mb: 1
                                }}
                              >
                                {playlist.title}
                              </Typography>
                              
                              {/* Learning Progress Section */}
                              {(() => {
                                const enrolledCourse = enrolledCourses.find(c => c.playlistId === playlist.id);
                                const completedCount = enrolledCourse ? (progress[playlist.id]?.length || 0) : 0;
                                const totalVideos = enrolledCourse ? enrolledCourse.videos.length : 0;
                                const progressVal = totalVideos > 0 ? (completedCount / totalVideos) * 100 : 0;

                                // Calculate duration hours
                                let durationHours = playlist.durationHours;
                                if (enrolledCourse && enrolledCourse.videos.length > 0) {
                                  const hours = getPlaylistDurationHours(enrolledCourse.videos);
                                  if (hours > 0) durationHours = hours;
                                }

                                return (
                                  <Box sx={{ mt: 2, minHeight: '4.8em', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <Stack direction="row" sx={{ mb: 0.75, justifyContent: 'space-between', alignItems: 'center' }}>
                                      <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.05em' }}>
                                        LEARNING PROGRESS
                                      </Typography>
                                      <Typography variant="caption" sx={{ fontWeight: 700, color: enrolledCourse ? 'primary.main' : 'text.disabled', fontSize: '0.65rem' }}>
                                        {enrolledCourse 
                                          ? `${completedCount}/${totalVideos} Videos${durationHours ? ` • ${durationHours} hrs` : ''}` 
                                          : `Not Started${durationHours ? ` • ${durationHours} hrs` : ''}`
                                        }
                                      </Typography>
                                    </Stack>
                                    <LinearProgress 
                                      variant="determinate" 
                                      value={progressVal} 
                                      sx={{ 
                                        height: 8, 
                                        borderRadius: 4, 
                                        bgcolor: 'divider',
                                        '& .MuiLinearProgress-bar': {
                                          borderRadius: 4
                                        }
                                      }} 
                                    />
                                  </Box>
                                );
                              })()}
                            </CardContent>

                            {/* Actions */}
                            <Stack direction="row" spacing={1} sx={{ p: 2.5, pt: 0 }}>
                              <Button
                                fullWidth
                                variant="contained"
                                startIcon={loadingPlaylists[playlist.id] ? null : <PlayArrow />}
                                onClick={() => handleWatchNow(playlist, selectedSubject.title)}
                                sx={{ borderRadius: 3, py: 1 }}
                                disableElevation
                                disabled={loadingPlaylists[playlist.id]}
                              >
                                {loadingPlaylists[playlist.id] 
                                  ? 'Loading...' 
                                  : (enrolled ? 'Continue' : 'Watch Now')
                                }
                              </Button>
                              {safeNotesUrl && (
                                <Tooltip title="Download Handwritten Notes">
                                  <IconButton
                                    href={safeNotesUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Download Handwritten Notes"
                                    sx={{
                                      bgcolor: 'rgba(16, 185, 129, 0.05)',
                                      color: 'success.main',
                                      '&:hover': {
                                        bgcolor: 'success.main',
                                        color: 'white'
                                      },
                                      borderRadius: 3,
                                      width: 44
                                    }}
                                  >
                                    <Description fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              )}
                              <Tooltip title={enrolled ? 'Remove from My Courses' : 'Bookmark to My Courses'}>
                                <IconButton
                                  onClick={() => handleBookmarkToggle(playlist, selectedSubject.title)}
                                  disabled={loadingPlaylists[playlist.id]}
                                  aria-label={enrolled ? 'Remove from My Courses' : 'Bookmark to My Courses'}
                                  sx={{
                                    bgcolor: enrolled ? 'rgba(211, 47, 47, 0.05)' : 'rgba(99, 102, 241, 0.05)',
                                    color: enrolled ? 'error.main' : 'primary.main',
                                    '&:hover': {
                                      bgcolor: enrolled ? 'error.main' : 'primary.main',
                                      color: 'white'
                                    },
                                    borderRadius: 3,
                                    width: 44
                                  }}
                                >
                                  {enrolled ? <BookmarkRemove fontSize="small" /> : <BookmarkAdd fontSize="small" />}
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </Card>
                        </Grid>
                      );
                    })}
                  </Grid>
                </Box>
              );
            })
          )}
        </Box>
      )}
      <Snackbar
        open={!!errorMessage}
        autoHideDuration={6000}
        onClose={() => setErrorMessage('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setErrorMessage('')} severity="error" sx={{ width: '100%', borderRadius: 3 }}>
          {errorMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ExamDetail;
