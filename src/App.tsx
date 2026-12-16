import { useState, useMemo, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link as RouterLink } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, Container, Typography, Button } from '@mui/material';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

// Components & Layout
import Layout from './components/Layout';

// Views
import Home from './views/Home';
import Dashboard from './views/Dashboard';
import ExamDetail from './views/ExamDetail';
import CoursePlayer from './views/CoursePlayer';
import SelectExam from './views/SelectExam';

const THEME_STORAGE_KEY = 'vikramshila-theme-mode';

function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
      <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
        404
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        The page you are looking for does not exist.
      </Typography>
      <Button variant="contained" component={RouterLink} to="/" disableElevation sx={{ borderRadius: 3, px: 4 }}>
        Go Home
      </Button>
    </Container>
  );
}

function App() {
  const [mode, setMode] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage errors (e.g., private mode restrictions)
    }
    return 'dark';
  });

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }, [mode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: '#6366f1', // Indigo for a professional look
          },
          secondary: {
            main: '#ec4899',
          },
          background: {
            default: mode === 'light' ? '#f8fafc' : '#0a0a0a',
            paper: mode === 'light' ? '#ffffff' : '#121212',
          },
          divider: mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)',
        },
        typography: {
          fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
          h1: { fontWeight: 800 },
          h2: { fontWeight: 700 },
          h3: { fontWeight: 700 },
          h4: { fontWeight: 700 },
          h5: { fontWeight: 600 },
          h6: { fontWeight: 600 },
          button: { textTransform: 'none', fontWeight: 600 },
        },
        shape: {
          borderRadius: 12,
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                boxShadow: 'none',
                '&:hover': {
                  boxShadow: 'none',
                },
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: 'none',
              },
            },
          },
        },
      }),
    [mode],
  );

  const toggleColorMode = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };

  const routerBasename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router basename={routerBasename}>
        <Layout mode={mode} toggleColorMode={toggleColorMode}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/exam/:examId" element={<ExamDetail />} />
            <Route path="/course/:playlistId" element={<CoursePlayer />} />
            <Route path="/select-exam" element={<SelectExam />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
