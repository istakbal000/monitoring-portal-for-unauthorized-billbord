import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Grid, 
  Paper, 
  Typography, 
  Avatar, 
  Divider,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Button,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  useTheme
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Search as SearchIcon,
  FilterList as FilterListIcon,
  MoreVert as MoreVertIcon,
  Assignment as ReportIcon,
  CheckCircle as ResolvedIcon,
  Pending as PendingIcon,
  Warning as WarningIcon,
  Add as AddIcon,
  Sort as SortIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

// Styled components with proper theme colors
const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 12,
  boxShadow: theme.shadows[2],
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  border: `1px solid ${theme.palette.divider}`,
}));

const StatCard = ({ title, value, change, icon: Icon, color }) => {
  const theme = useTheme();
  
  // Map color props to theme colors
  const getColor = (color) => {
    const colorMap = {
      primary: theme.palette.primary.main,
      secondary: theme.palette.secondary.main,
      success: theme.palette.success.main,
      warning: theme.palette.warning.main,
      error: theme.palette.error.main,
    };
    return colorMap[color] || color;
  };

  const colorValue = getColor(color);

  return (
    <StyledPaper>
      <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>
        <Box 
          sx={{
            bgcolor: `${colorValue}15`,
            color: colorValue,
            p: 1,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 40,
            height: 40
          }}
        >
          <Icon />
        </Box>
      </Box>
      <Box>
        <Typography variant="h4" component="div" gutterBottom>
          {value}
        </Typography>
        <Box display="flex" alignItems="center">
          {change > 0 ? (
            <Typography variant="body2" sx={{ color: 'success.main' }}>
              +{change}% from last month
            </Typography>
          ) : (
            <Typography variant="body2" sx={{ color: 'error.main' }}>
              {change}% from last month
            </Typography>
          )}
        </Box>
      </Box>
    </StyledPaper>
  );
};

const StatusChip = ({ status }) => {
  const theme = useTheme();
  
  const statusConfig = {
    pending: { 
      label: 'Pending',
      color: theme.palette.warning.main,
      bgColor: `${theme.palette.warning.main}15`,
      icon: <PendingIcon fontSize="small" />
    },
    in_progress: {
      label: 'In Progress',
      color: theme.palette.info?.main || theme.palette.primary.main,
      bgColor: `${theme.palette.info?.main || theme.palette.primary.main}15`,
      icon: <RefreshIcon fontSize="small" />
    },
    resolved: {
      label: 'Resolved',
      color: theme.palette.success.main,
      bgColor: `${theme.palette.success.main}15`,
      icon: <ResolvedIcon fontSize="small" />
    },
    rejected: {
      label: 'Rejected',
      color: theme.palette.error.main,
      bgColor: `${theme.palette.error.main}15`,
      icon: <WarningIcon fontSize="small" />
    },
  };

  const config = statusConfig[status.toLowerCase()] || {
    label: status,
    color: theme.palette.text.secondary,
    bgColor: theme.palette.action.hover,
    icon: <PendingIcon fontSize="small" />
  };

  return (
    <Chip
      size="small"
      label={config.label}
      sx={{
        backgroundColor: config.bgColor,
        color: config.color,
        textTransform: 'capitalize',
        fontWeight: 600,
        '& .MuiChip-icon': {
          color: 'inherit !important',
          marginLeft: '4px',
          marginRight: '4px'
        },
        '& .MuiChip-label': {
          paddingLeft: '4px',
          paddingRight: '4px'
        }
      }}
      icon={config.icon}
    />
  );
};

// Sample data
const reports = [
  { 
    id: 'REP-001', 
    title: 'Unauthorized Billboard Installation', 
    location: 'Downtown Area', 
    status: 'pending',
    date: '2023-06-15',
    priority: 'high',
    category: 'Zoning Violation'
  },
  { 
    id: 'REP-002', 
    title: 'Damaged Public Property', 
    location: 'Central Park', 
    status: 'in_progress',
    date: '2023-06-14',
    priority: 'medium',
    category: 'Property Damage'
  },
  { 
    id: 'REP-003', 
    title: 'Illegal Dumping', 
    location: 'Riverside', 
    status: 'resolved',
    date: '2023-06-10',
    priority: 'high',
    category: 'Environmental'
  },
  { 
    id: 'REP-004', 
    title: 'Noise Complaint', 
    location: 'Residential Area', 
    status: 'pending',
    date: '2023-06-16',
    priority: 'low',
    category: 'Noise'
  },
  { 
    id: 'REP-005', 
    title: 'Graffiti on Public Wall', 
    location: 'Main Street', 
    status: 'rejected',
    date: '2023-06-12',
    priority: 'medium',
    category: 'Vandalism'
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredReports = reports.filter(report => 
    (report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     report.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filter === 'all' || report.status === filter)
  );

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleFilterSelect = (status) => {
    setFilter(status);
    handleMenuClose();
  };

  const handleReportClick = (reportId) => {
    navigate(`/reports/${reportId}`);
  };

  const handleNewReport = () => {
    navigate('/reports/new');
  };

  const stats = {
    total: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    inProgress: reports.filter(r => r.status === 'in_progress').length,
    resolved: reports.filter(r => r.status === 'resolved').length,
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Reports Dashboard
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleNewReport}
          sx={{ textTransform: 'none' }}
        >
          New Report
        </Button>
      </Box>
      
      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Total Reports" 
            value={stats.total} 
            change={12} 
            icon={ReportIcon}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Resolved" 
            value={stats.resolved} 
            change={8} 
            icon={ResolvedIcon}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="In Progress" 
            value={stats.inProgress} 
            change={-2} 
            icon={RefreshIcon}
            color="secondary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Pending" 
            value={stats.pending} 
            change={-5} 
            icon={PendingIcon}
            color="warning"
          />
        </Grid>
      </Grid>
      
      {/* Reports Table */}
      <StyledPaper>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h6">Recent Reports</Typography>
          
          <Box display="flex" gap={2}>
            <TextField
              size="small"
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
                sx: { minWidth: 250 }
              }}
            />
            
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={handleMenuClick}
              sx={{ textTransform: 'none' }}
            >
              {filter === 'all' ? 'All' : filter.split('_').map(word => 
                word.charAt(0).toUpperCase() + word.slice(1)
              ).join(' ')}
            </Button>
            
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <MenuItem onClick={() => handleFilterSelect('all')}>
                <ListItemText>All Reports</ListItemText>
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect('pending')}>
                <ListItemIcon><PendingIcon color="warning" /></ListItemIcon>
                <ListItemText>Pending</ListItemText>
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect('in_progress')}>
                <ListItemIcon><RefreshIcon color="info" /></ListItemIcon>
                <ListItemText>In Progress</ListItemText>
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect('resolved')}>
                <ListItemIcon><ResolvedIcon color="success" /></ListItemIcon>
                <ListItemText>Resolved</ListItemText>
              </MenuItem>
              <MenuItem onClick={() => handleFilterSelect('rejected')}>
                <ListItemIcon><WarningIcon color="error" /></ListItemIcon>
                <ListItemText>Rejected</ListItemText>
              </MenuItem>
            </Menu>
          </Box>
        </Box>
        
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Report ID</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredReports.map((report) => (
                <TableRow 
                  key={report.id} 
                  hover 
                  onClick={() => handleReportClick(report.id)}
                  sx={{ cursor: 'pointer' }}
                >
                  <TableCell>{report.id}</TableCell>
                  <TableCell>
                    <Typography variant="subtitle2">{report.title}</Typography>
                  </TableCell>
                  <TableCell>{report.location}</TableCell>
                  <TableCell>{report.category}</TableCell>
                  <TableCell>{new Date(report.date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Chip 
                      label={report.priority} 
                      size="small"
                      color={
                        report.priority === 'high' ? 'error' :
                        report.priority === 'medium' ? 'warning' : 'default'
                      }
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <StatusChip status={report.status} />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={(e) => e.stopPropagation()}>
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {filteredReports.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">
                      No reports found matching your criteria
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </StyledPaper>
    </Box>
  );
};

export default Dashboard;
