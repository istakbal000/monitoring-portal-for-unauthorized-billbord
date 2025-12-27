import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  CircularProgress,
  Button,
  Box,
  IconButton,
  Tooltip
} from '@mui/material';
import { Add as AddIcon, Visibility as ViewIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { billboardApi } from '../services/api';

const BillboardDashboard = () => {
  const [billboards, setBillboards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBillboards = async () => {
      try {
        const response = await billboardApi.getAll();
        setBillboards(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching billboards:', err);
        setError('Failed to load billboards');
        setLoading(false);
      }
    };

    fetchBillboards();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this billboard?')) {
      try {
        await billboardApi.delete(id);
        setBillboards(billboards.filter(billboard => billboard._id !== id));
      } catch (err) {
        console.error('Error deleting billboard:', err);
        setError('Failed to delete billboard');
      }
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography color="error">{error}</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography component="h1" variant="h4">Permitted Billboards</Typography>
        <Button 
          variant="contained" 
          color="primary" 
          startIcon={<AddIcon />}
          onClick={() => navigate('/billboards/new')}
        >
          Add Billboard
        </Button>
      </Box>
      
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader aria-label="billboards table">
            <TableHead>
              <TableRow>
                <TableCell>Permit ID</TableCell>
                <TableCell>Owner</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Valid From</TableCell>
                <TableCell>Valid Until</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {billboards.length > 0 ? (
                billboards.map((billboard) => (
                  <TableRow key={billboard._id}>
                    <TableCell>{billboard.permitId}</TableCell>
                    <TableCell>{billboard.owner}</TableCell>
                    <TableCell>{billboard.location?.address || 'N/A'}</TableCell>
                    <TableCell>{new Date(billboard.validFrom).toLocaleDateString()}</TableCell>
                    <TableCell>{new Date(billboard.validUntil).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Box 
                        component="span" 
                        sx={{
                          p: '4px 8px',
                          borderRadius: 1,
                          bgcolor: billboard.isActive ? 'success.light' : 'error.light',
                          color: 'white',
                          fontSize: '0.875rem'
                        }}
                      >
                        {billboard.isActive ? 'Active' : 'Inactive'}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box display="flex" gap={1}>
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => navigate(`/billboards/${billboard._id}`)}
                          >
                            <ViewIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton
                            size="small"
                            onClick={() => navigate(`/billboards/${billboard._id}/edit`)}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDelete(billboard._id)}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No billboards found. Add your first billboard to get started.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default BillboardDashboard;
