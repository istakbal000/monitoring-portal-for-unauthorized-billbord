import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Container, 
  Typography, 
  Button, 
  Paper, 
  Box, 
  TextField,
  Grid,
  Card,
  CardContent,
  CardActions
} from '@mui/material';
import { Add as AddIcon, Report as ReportIcon } from '@mui/icons-material';

const PublicDashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const handleNewReport = () => {
    navigate('/reports/new');
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Report a Billboard Violation
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={handleNewReport}
        >
          New Report
        </Button>
      </Box>

      <TextField
        fullWidth
        variant="outlined"
        placeholder="Search for billboards..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ mb: 3 }}
      />

      <Grid container spacing={3}>
        {/* Example billboard cards - in a real app, these would be fetched from an API */}
        <Grid item xs={12} md={6} lg={4}>
          <Card elevation={3}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <ReportIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" component="div">
                  Billboard #1234
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" paragraph>
                Location: Main Street, Downtown
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Status: Active
              </Typography>
            </CardContent>
            <CardActions>
              <Button 
                size="small" 
                color="primary"
                onClick={() => navigate('/reports/new?billboard=1234')}
              >
                Report Issue
              </Button>
            </CardActions>
          </Card>
        </Grid>
      </Grid>

      <Box mt={4}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            How to Report a Violation
          </Typography>
          <Typography paragraph>
            1. Click on "New Report" to start a new violation report
          </Typography>
          <Typography paragraph>
            2. Fill in the required information about the violation
          </Typography>
          <Typography paragraph>
            3. Submit your report for review
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
};

export default PublicDashboard;
