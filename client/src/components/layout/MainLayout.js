import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useTheme, styled } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Box, CssBaseline, Toolbar, Drawer, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const drawerWidth = 240;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: 0,
    ...(open && {
      transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
      marginLeft: `${drawerWidth}px`,
    }),
    [theme.breakpoints.down('md')]: {
      padding: theme.spacing(2),
    },
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(1.5),
    },
  })
);

const MainLayout = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile sidebar when route changes
  useEffect(() => {
    if (mobileOpen) {
      handleDrawerClose();
    }
  }, [location]);

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
    setTimeout(() => setIsClosing(false), 300); // Match transition duration
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <CssBaseline />
      
      {/* App Bar */}
      <Navbar 
        position="fixed"
        open={mobileOpen}
        drawerWidth={drawerWidth}
        onMenuClick={handleDrawerToggle}
      />
      
      {/* Sidebar Drawer */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="mailbox folders"
      >
        <Drawer
          variant={isMobile ? 'temporary' : 'permanent'}
          open={mobileOpen}
          onClose={handleDrawerClose}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box',
              width: drawerWidth,
              borderRight: 'none',
              boxShadow: theme.shadows[3],
            },
          }}
        >
          <Sidebar onClose={handleDrawerClose} />
        </Drawer>
      </Box>
      
      {/* Main Content */}
      <Main 
        open={!isMobile && mobileOpen}
        sx={{ 
          flexGrow: 1, 
          p: 3,
          minHeight: '100vh',
          backgroundColor: theme.palette.background.default,
          [theme.breakpoints.down('sm')]: {
            p: 1.5,
          },
        }}
      >
        <Toolbar /> {/* This pushes content below the app bar */}
        <Box 
          sx={{ 
            maxWidth: 1400, 
            mx: 'auto',
            width: '100%',
            [theme.breakpoints.down('md')]: {
              maxWidth: '100%',
            },
          }}
        >
          <Outlet />
        </Box>
      </Main>
    </Box>
  );
};

export default MainLayout;
