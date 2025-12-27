import React from 'react';
import { Box, Typography, Paper, Grid, useTheme, useMediaQuery } from '@mui/material';
import { 
  People as PeopleIcon,
  Report as ReportIcon,
  LocationOn as LocationIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material';

const StatCard = ({ icon: Icon, title, value, color }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Paper 
      elevation={2} 
      sx={{ 
        p: 3, 
        borderRadius: 2,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: isMobile ? 'center' : 'flex-start',
        textAlign: isMobile ? 'center' : 'left',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: theme.shadows[4],
        },
      }}
    >
      <Box 
        sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          mb: 1.5,
          color: color || 'primary.main',
        }}
      >
        <Icon fontSize="large" />
      </Box>
      <Typography variant="h4" component="div" fontWeight="bold" gutterBottom>
        {value}
      </Typography>
      <Typography variant="body1" color="text.secondary">
        {title}
      </Typography>
    </Paper>
  );
};

const AdminDashboard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Mock data - replace with actual API calls
  const stats = [
    { 
      icon: PeopleIcon, 
      title: 'Total Users', 
      value: '1,234', 
      color: theme.palette.primary.main 
    },
    { 
      icon: ReportIcon, 
      title: 'Reports This Month', 
      value: '156', 
      color: theme.palette.secondary.main 
    },
    { 
      icon: LocationIcon, 
      title: 'Active Billboards', 
      value: '89', 
      color: theme.palette.success.main 
    },
    { 
      icon: WarningIcon, 
      title: 'Pending Approvals', 
      value: '23', 
      color: theme.palette.warning.main 
    },
  ];

  const recentActivities = [
    { id: 1, user: 'John Doe', action: 'added a new billboard', time: '2 minutes ago', status: 'success' },
    { id: 2, user: 'Jane Smith', action: 'reported an issue', time: '1 hour ago', status: 'warning' },
    { id: 3, user: 'Admin', action: 'updated user permissions', time: '3 hours ago', status: 'info' },
    { id: 4, user: 'Mike Johnson', action: 'uploaded documents', time: '5 hours ago', status: 'success' },
    { id: 5, user: 'Sarah Williams', action: 'requested verification', time: '1 day ago', status: 'warning' },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircleIcon color="success" fontSize="small" sx={{ mr: 1 }} />;
      case 'warning':
        return <WarningIcon color="warning" fontSize="small" sx={{ mr: 1 }} />;
      default:
        return null;
    }
  };

  return (
    <Box sx={{ p: isMobile ? 2 : 3 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
        Admin Dashboard
      </Typography>
      
      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard 
              icon={stat.icon} 
              title={stat.title} 
              value={stat.value} 
              color={stat.color} 
            />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Recent Activities */}
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
              Recent Activities
            </Typography>
            <Box>
              {recentActivities.map((activity) => (
                <Box 
                  key={activity.id} 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    py: 1.5,
                    borderBottom: `1px solid ${theme.palette.divider}`,
                    '&:last-child': {
                      borderBottom: 'none',
                    },
                  }}
                >
                  {getStatusIcon(activity.status)}
                  <Typography variant="body1">
                    <strong>{activity.user}</strong> {activity.action} • {activity.time}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
              Quick Actions
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {[
                { label: 'Manage Users', path: '/admin/users' },
                { label: 'View Reports', path: '/admin/reports' },
                { label: 'System Settings', path: '/admin/settings' },
                { label: 'View Analytics', path: '/admin/analytics' },
              ].map((action, index) => (
                <Box 
                  key={index}
                  sx={{
                    p: 2,
                    borderRadius: 1,
                    bgcolor: 'action.hover',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s',
                    '&:hover': {
                      bgcolor: 'action.selected',
                    },
                  }}
                >
                  <Typography>{action.label}</Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;
