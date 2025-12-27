import React, { useState, useMemo, useCallback } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { useTheme, styled, alpha } from '@mui/material/styles';
import { useAuth } from '../../contexts/AuthContext';
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Typography,
  Divider,
  Avatar,
  Tooltip,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Report as ReportIcon,
  Flag as FlagIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
  ExpandLess,
  ExpandMore,
} from '@mui/icons-material';

const drawerWidth = 280;

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  '& .MuiDrawer-paper': {
    width: drawerWidth,
    backgroundColor: theme.palette.background.paper,
    borderRight: 'none',
    boxShadow: theme.shadows[3],
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    [theme.breakpoints.down('md')]: {
      position: 'fixed',
      zIndex: theme.zIndex.drawer + 1,
    },
  },
}));

const StyledListItemButton = styled(ListItemButton)(({ theme, active }) => ({
  borderRadius: theme.shape.borderRadius,
  margin: theme.spacing(0.5, 1.5, 0.5, 1.5),
  padding: theme.spacing(1, 2),
  '&.Mui-selected': {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    color: theme.palette.primary.main,
    '& .MuiListItemIcon-root': {
      color: theme.palette.primary.main,
    },
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.15),
    },
  },
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
}));

const menuItems = [
  {
    title: 'Dashboard',
    path: '/dashboard',
    icon: <DashboardIcon />,
    roles: ['admin', 'public'],
  },
  {
    title: 'Reports',
    path: '/reports',
    icon: <ReportIcon />,
    roles: ['admin', 'public'],
  },
  {
    title: 'Billboards',
    path: '/billboards',
    icon: <FlagIcon />,
    roles: ['admin', 'public'],
  },
  {
    title: 'Users',
    path: '/users',
    icon: <PeopleIcon />,
    roles: ['admin'],
    subItems: [
      { title: 'All Users', path: '/users' },
      { title: 'Roles', path: '/users/roles' },
      { title: 'Permissions', path: '/users/permissions' },
    ],
  },
  {
    title: 'Settings',
    path: '/settings',
    icon: <SettingsIcon />,
    roles: ['admin', 'public'],
  },
];

const Sidebar = ({ mobileOpen, onClose, isMobile }) => {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [openItems, setOpenItems] = useState({});
  const { user, isAdmin } = useAuth();

  // Toggle submenu
  const handleClick = useCallback((title) => {
    setOpenItems(prev => ({
      ...prev,
      [title]: !prev[title],
    }));
  }, []);

  // Filter menu items based on user role
  const filteredMenuItems = useMemo(() => {
    return menuItems.filter((item) => {
      if (item.roles.includes('admin') && isAdmin()) return true;
      return item.roles.includes('public');
    });
  }, [isAdmin]);

  // Check if a menu item is active
  const isActive = useCallback((path, subItems = []) => {
    if (location.pathname === path) return true;
    return subItems.some((subItem) => location.pathname.startsWith(subItem.path));
  }, [location.pathname]);

  // Handle navigation and menu toggling
  const handleNavigation = useCallback((item, hasSubItems, event) => {
    if (hasSubItems) {
      event.preventDefault();
      handleClick(item.title);
    } else if (isMobile) {
      onClose();
    }
  }, [isMobile, onClose, handleClick]);

  const renderSubItems = (subItems, parentPath) => {
    if (!subItems || subItems.length === 0) return null;

    return (
      <Collapse in={true} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {subItems.map((subItem) => (
            <ListItemButton
              key={subItem.title}
              component={RouterLink}
              to={`${parentPath}${subItem.path}`}
              selected={location.pathname === `${parentPath}${subItem.path}`}
              onClick={() => isMobile && onClose()}
              sx={{
                pl: 6,
                '&.Mui-selected': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.15),
                  },
                },
              }}
            >
              <ListItemText 
                primary={subItem.title} 
                primaryTypographyProps={{
                  variant: 'body2',
                  color: 'text.secondary',
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Collapse>
    );
  };

  return (
    <StyledDrawer
      variant={isMobile ? 'temporary' : 'permanent'}
      open={!isMobile || mobileOpen}
      onClose={onClose}
      ModalProps={{
        keepMounted: true, // Better open performance on mobile
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* User Profile */}
        <Box
          sx={{
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <Avatar
            sx={{
              width: 64,
              height: 64,
              mb: 2,
              bgcolor: 'primary.main',
              fontSize: '1.5rem',
              fontWeight: 600,
            }}
          >
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </Avatar>
          <Typography variant="subtitle1" fontWeight={600} noWrap>
            {user?.name || 'User Name'}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            {isAdmin() ? 'Administrator' : 'Standard User'}
          </Typography>
        </Box>

        <Divider />

        {/* Navigation Items */}
        <List sx={{ flex: 1, overflowY: 'auto', p: 1.5 }}>
          {filteredMenuItems.map((item) => {
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isItemActive = isActive(item.path, hasSubItems ? item.subItems : []);

            return (
              <React.Fragment key={item.title}>
                <ListItem disablePadding>
                  <StyledListItemButton
                    component={RouterLink}
                    to={item.path}
                    selected={isItemActive}
                    onClick={(e) => handleNavigation(item, hasSubItems, e)}
                  >
                    <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.title} />
                    {hasSubItems && (
                      <>{openItems[item.title] ? <ExpandLess /> : <ExpandMore />}</>
                    )}
                  </StyledListItemButton>
                </ListItem>
                {hasSubItems && (
                  <Collapse in={openItems[item.title]} timeout="auto" unmountOnExit>
                    {renderSubItems(item.subItems, item.path)}
                  </Collapse>
                )}
              </React.Fragment>
            );
          })}
        </List>
      </Box>
    </StyledDrawer>
  );
};

export default React.memo(Sidebar);
