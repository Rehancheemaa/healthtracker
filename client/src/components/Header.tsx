import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Box,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  PersonAdd as PersonAddIcon,
  Pets as PetsIcon,
  Vaccines as VaccinesIcon,
  MedicalServices as MedicalServicesIcon,
  Notifications as NotificationsIcon,
  Assessment as AssessmentIcon,
  Description as DescriptionIcon,
  Info as InfoIcon,
  Logout as LogoutIcon,
  Home as HomeIcon,
} from '@mui/icons-material';
import styles from './Header.module.css';

const navItems = [
  { text: 'Dashboard', to: '/dashboard', icon: <DashboardIcon /> },
  { text: 'Add Child', to: '/add-child', icon: <PersonAddIcon /> },
  { text: 'Add Pet', to: '/add-pet', icon: <PetsIcon /> },
  { text: 'Vaccinations', to: '/vaccinations', icon: <VaccinesIcon /> },
  { text: 'Health Records', to: '/records', icon: <MedicalServicesIcon /> },
  { text: 'Reminders', to: '/reminders', icon: <NotificationsIcon /> },
  { text: 'Reports', to: '/reports', icon: <AssessmentIcon /> },
  { text: 'Certificates', to: '/certificates', icon: <DescriptionIcon /> },
  { text: 'About', to: '/about', icon: <InfoIcon /> },
];

const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    console.log('User logged out');
    navigate('/login');
  };

  const drawer = (
    <Box
      sx={{ width: 250, height: '100%', bgcolor: 'background.paper' }}
      role="presentation"
      onClick={handleDrawerToggle}
    >
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
          HealthTrack Pro
        </Typography>
      </Box>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton component={Link} to={item.to}>
              <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout}>
            <ListItemIcon sx={{ minWidth: 40 }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="sticky" sx={{ bgcolor: '#2c3e50' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
            <Box
              component={Link}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                color: 'inherit',
                '&:hover': {
                  opacity: 0.9,
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
                <HomeIcon />
              </Box>
              <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                HealthTrack Pro
              </Typography>
            </Box>
            <Box sx={{ display: { xs: 'none', md: 'flex' }, ml: 4 }}>
              {navItems.map((item) => (
                <IconButton
                  key={item.text}
                  component={Link}
                  to={item.to}
                  color="inherit"
                  sx={{
                    mx: 0.5,
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                  title={item.text}
                >
                  {item.icon}
                </IconButton>
              ))}
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ mr: 2, display: { xs: 'none', sm: 'block' } }}>
              Welcome, User
            </Typography>
            <IconButton
              color="inherit"
              onClick={handleLogout}
              sx={{
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
              title="Logout"
            >
              <LogoutIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: 250,
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
    </>
  );
};

export default Header;