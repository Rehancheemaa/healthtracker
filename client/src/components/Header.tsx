import React from 'react';
import { Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import { Home as HomeIcon } from '@mui/icons-material';

const Header: React.FC = () => {
  return (
    <AppBar position="sticky" sx={{ bgcolor: '#2c3e50' }}>
      <Toolbar sx={{ justifyContent: 'center' }}>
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
      </Toolbar>
    </AppBar>
  );
};

export default Header;