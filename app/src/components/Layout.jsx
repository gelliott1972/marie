import { Box, BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import FlagIcon from '@mui/icons-material/Flag';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import SettingsIcon from '@mui/icons-material/Settings';
import { useState } from 'react';

const Layout = ({ children, initialNav = 0, onNavChange }) => {
  const [navValue, setNavValue] = useState(initialNav);

  const handleNavChange = (event, newValue) => {
    setNavValue(newValue);
    onNavChange?.(newValue);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: '480px',
          minHeight: '100vh',
          backgroundColor: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          boxShadow: '0 0 20px rgba(0, 0, 0, 0.1)',
        }}
      >
        {/* Main Content Area */}
        <Box
          sx={{
            flex: 1,
            overflowY: 'auto',
            paddingBottom: '72px', // Space for bottom nav
          }}
        >
          {children}
        </Box>

        {/* Bottom Navigation */}
        <Paper
          sx={{
            position: 'fixed',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            maxWidth: '480px',
            zIndex: 1000,
          }}
          elevation={3}
        >
          <BottomNavigation
            value={navValue}
            onChange={handleNavChange}
            showLabels
            sx={{
              backgroundColor: '#ffffff',
              borderTop: '1px solid #f0f0f0',
              '& .Mui-selected': {
                color: '#FF5A5F',
              },
              '& .MuiBottomNavigationAction-root': {
                color: '#717171',
                minWidth: 'auto',
                padding: '8px 12px',
                '&:hover': {
                  color: '#FF5A5F',
                },
              },
              '& .MuiBottomNavigationAction-label': {
                fontSize: '0.7rem',
                marginTop: '4px',
                '&.Mui-selected': {
                  fontSize: '0.7rem',
                },
              },
            }}
          >
            <BottomNavigationAction label="Home" icon={<HomeIcon />} />
            <BottomNavigationAction label="Goals" icon={<FlagIcon />} />
            <BottomNavigationAction
              label="Add"
              icon={
                <AddCircleIcon
                  sx={{
                    fontSize: '2rem',
                    color: '#FF5A5F',
                  }}
                />
              }
            />
            <BottomNavigationAction label="Settings" icon={<SettingsIcon />} />
          </BottomNavigation>
        </Paper>
      </Box>
    </Box>
  );
};

export default Layout;
