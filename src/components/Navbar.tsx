import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Container,
  Button,
  Stack,
  Box,
  Menu,
  MenuItem,
  Tooltip,
} from '@mui/material';
import {
  Brightness4,
  Brightness7,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { EXAMS } from '../data/catalog';
import { useStore } from '../store/useStore';
import { getExamShortName } from '../utils/helpers';

interface NavbarProps {
  mode: 'light' | 'dark';
  toggleColorMode: () => void;
}

const Navbar = ({ mode, toggleColorMode }: NavbarProps) => {
  const navigate = useNavigate();
  const preferredExam = useStore(state => state.preferredExam);
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState<null | HTMLElement>(null);

  const validPreferredExam = preferredExam && EXAMS.some(e => e.id === preferredExam) ? preferredExam : null;
  const ctaTarget = validPreferredExam ? `/exam/${validPreferredExam}` : '/select-exam';

  const handleCloseMobileMenu = () => setMobileMenuAnchor(null);

  return (
    <AppBar component="header" position="sticky" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.default', color: 'text.primary' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', textDecoration: 'none', color: 'inherit' }} component={Link} to="/">
            <Typography variant="h6" component="div" sx={{ fontWeight: 800, letterSpacing: -0.5 }}>
              Vikramshila
            </Typography>
          </Box>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              <IconButton onClick={toggleColorMode} color="inherit" aria-label="Toggle color mode">
                {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            </Tooltip>
            <Button color="inherit" component={Link} to="/dashboard" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
              My Courses
            </Button>
            {validPreferredExam && (
              <Button 
                color="inherit" 
                component={Link}
                to="/select-exam"
                sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              >
                Switch Goal
              </Button>
            )}
            <Button
              variant="contained"
              component={Link}
              to={ctaTarget}
              disableElevation
              sx={{ whiteSpace: 'nowrap' }}
            >
              {validPreferredExam ? `${getExamShortName(validPreferredExam)} Prep` : 'Get Started'}
            </Button>
            <IconButton
              color="inherit"
              aria-label="Open navigation menu"
              onClick={(e) => setMobileMenuAnchor(e.currentTarget)}
              sx={{ display: { xs: 'inline-flex', sm: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={mobileMenuAnchor}
              open={Boolean(mobileMenuAnchor)}
              onClose={handleCloseMobileMenu}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem onClick={() => { handleCloseMobileMenu(); navigate('/dashboard'); }}>
                My Courses
              </MenuItem>
              {validPreferredExam && (
                <MenuItem onClick={() => { handleCloseMobileMenu(); navigate('/select-exam'); }}>
                  Switch Goal
                </MenuItem>
              )}
            </Menu>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
