import {
  Box,
  Button,
  CssBaseline,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import PlaceIcon from '@mui/icons-material/Place';
import LogoutIcon from '@mui/icons-material/Logout';
import PublicIcon from '@mui/icons-material/Public';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { useAuthContext } from '@/features/auth/context/useAuthContext';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#e14b3b' },
    background: { default: '#0f172a', paper: '#1b2436' },
    divider: 'rgba(255,255,255,0.08)',
  },
  typography: {
    fontFamily: '"Hanken Grotesk Variable", ui-sans-serif, system-ui, sans-serif',
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { textTransform: 'none', borderRadius: 8 } },
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
  },
});

const navItems = [
  { label: 'Resumen', to: '/admin', icon: <DashboardIcon /> },
  { label: 'Partidos', to: '/admin/matches', icon: <SportsSoccerIcon /> },
  { label: 'Sectores y estadios', to: '/admin/stadiums', icon: <PlaceIcon /> },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, logout } = useAuthContext();

  const title =
    pathname === '/admin/matches'
      ? 'Partidos'
      : pathname === '/admin/stadiums'
        ? 'Sectores y estadios'
        : 'Resumen de ventas';

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <Drawer
          variant="permanent"
          sx={{
            width: 240,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: 240,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              borderRight: '1px solid rgba(255,255,255,0.08)',
            },
          }}
        >
          <Toolbar sx={{ px: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 1 }}>
              WCT Admin
            </Typography>
          </Toolbar>
          <Divider />
          <List sx={{ px: 1, py: 1 }}>
            {navItems.map((item) => (
              <ListItemButton
                key={item.to}
                selected={pathname === item.to}
                onClick={() => navigate(item.to)}
                sx={{ borderRadius: 2, mb: 0.5 }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
          <Box sx={{ mt: 'auto', p: 2 }}>
            <Button fullWidth startIcon={<PublicIcon />} onClick={() => navigate('/')} sx={{ mb: 1 }}>
              Volver al sitio
            </Button>
            <Button fullWidth color="inherit" startIcon={<LogoutIcon />} onClick={handleLogout}>
              Cerrar sesión
            </Button>
          </Box>
        </Drawer>

        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Toolbar sx={{ borderBottom: '1px solid rgba(255,255,255,0.08)', px: { xs: 2, md: 3 } }}>
            <Typography variant="h5" sx={{ fontWeight: 700, flexGrow: 1 }}>
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user?.email}
            </Typography>
          </Toolbar>
          <Box sx={{ p: { xs: 2, md: 3 } }}>
            <Outlet />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
