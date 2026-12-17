import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  Chip,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { EXAMS } from '../data/catalog';
import { useStore } from '../store/useStore';
import { getExamPlaylistCount, isExamComingSoon } from '../utils/helpers';
import { usePageSeo } from '../utils/seo';

const SelectExam = () => {
  const navigate = useNavigate();
  const setPreferredExam = useStore(state => state.setPreferredExam);

  usePageSeo({
    title: 'Choose Your Exam | Vikramshila',
    description:
      'Select your target exam — JEE (Main + Advanced) or CAT / MBA — to access curated, distraction-free YouTube lecture playlists.',
    path: '/select-exam',
  });

  const handleSelectExam = (examId: string) => {
    setPreferredExam(examId);
    navigate(`/exam/${examId}`);
  };

  return (
    <Container maxWidth="md" sx={{ py: { xs: 8, md: 12 }, textAlign: 'center' }}>
      <Box sx={{ mb: 6 }}>
        <Typography 
          variant="h2" 
          gutterBottom 
          sx={{ 
            fontWeight: 800, 
            letterSpacing: '-0.02em',
            mb: 2
          }}
        >
          Choose Your Exam
        </Typography>
        <Typography 
          variant="h6" 
          color="text.secondary" 
          sx={{ maxWidth: 600, mx: 'auto', fontWeight: 400 }}
        >
          Select your goal to customize your dashboard with curated, high-quality learning playlists.
        </Typography>
      </Box>

      <Grid container spacing={4} sx={{ mt: 2 }}>
        {EXAMS.map((exam) => {
          const comingSoon = isExamComingSoon(exam);
          const moduleCount = getExamPlaylistCount(exam);

          return (
            <Grid key={exam.id} size={{ xs: 12, sm: 6 }}>
              <Card 
                sx={{ 
                  height: '100%', 
                  opacity: comingSoon ? 0.85 : 1,
                  transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s', 
                  '&:hover': { 
                    transform: 'translateY(-6px)',
                    borderColor: 'primary.main',
                    boxShadow: '0 12px 24px rgba(99,102,241,0.15)'
                  },
                  border: 1,
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  backgroundImage: 'none',
                  borderRadius: 4
                }}
                elevation={0}
              >
                <CardActionArea 
                  onClick={() => handleSelectExam(exam.id)} 
                  sx={{ height: '100%', p: 3, textAlign: 'left', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-start' }}
                >
                  <CardContent sx={{ p: 0, width: '100%' }}>
                    <Stack direction="row" useFlexGap sx={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 1, mb: 1.5 }}>
                      <Typography variant="h5" sx={{ fontWeight: 700 }}>
                        {exam.title}
                      </Typography>
                      <Chip
                        label={comingSoon ? 'Coming Soon' : `${moduleCount} Modules`}
                        size="small"
                        color={comingSoon ? 'default' : 'primary'}
                        variant={comingSoon ? 'outlined' : 'filled'}
                        sx={{ fontWeight: 700, fontSize: '0.7rem', flexShrink: 0, borderRadius: 1.5 }}
                      />
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                      {exam.description}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
};

export default SelectExam;
