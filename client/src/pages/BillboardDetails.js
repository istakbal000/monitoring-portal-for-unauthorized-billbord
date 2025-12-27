import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Container, 
  Typography, 
  Paper, 
  Button, 
  Grid, 
  Box, 
  Chip, 
  Divider, 
  Card, 
  CardContent,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Alert
} from '@mui/material';
import { 
  Edit as EditIcon, 
  Delete as DeleteIcon, 
  ArrowBack as ArrowBackIcon,
  LocationOn as LocationIcon,
  CalendarToday as CalendarIcon,
  Person as PersonIcon,
  CheckCircle as ActiveIcon,
  Cancel as InactiveIcon
} from '@mui/icons-material';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { billboardApi } from '../services/api';

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const BillboardDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [billboard, setBillboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    const fetchBillboard = async () => {
      try {
        const response = await billboardApi.getById(id);
        setBillboard(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching billboard:', err);
        setError('Failed to load billboard details');
        setLoading(false);
      }
    };

    fetchBillboard();
  }, [id]);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      setDeleteError('');
      await billboardApi.delete(id);
      navigate('/billboards', { 
        state: { message: 'Billboard deleted successfully' } 
      });
    } catch (err) {
      console.error('Error deleting billboard:', err);
      setDeleteError(err.response?.data?.message || 'Failed to delete billboard');
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
        <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={() => navigate(-1)}
          variant="outlined"
        >
          Go Back
        </Button>
      </Container>
    );
  }

  if (!billboard) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="warning">Billboard not found</Alert>
        <Button 
          component={Link} 
          to="/billboards" 
          startIcon={<ArrowBackIcon />}
          sx={{ mt: 2 }}
        >
          Back to Billboards
        </Button>
      </Container>
    );
  }

  const { 
    permitId, 
    owner, 
    location, 
    validFrom, 
    validUntil, 
    isActive,
    createdAt,
    updatedAt 
  } = billboard;

  const position = location?.coordinates?.length === 2 
    ? [location.coordinates[1], location.coordinates[0]] 
    : [0, 0];

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box mb={4}>
        <Button 
          component={Link}
          to="/billboards"
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 2 }}
        >
          Back to Billboards
        </Button>
        
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {permitId}
            </Typography>
            <Box display="flex" alignItems="center" mb={1}>
              <Chip 
                label={isActive ? 'Active' : 'Inactive'} 
                color={isActive ? 'success' : 'default'}
                size="small"
                icon={isActive ? <ActiveIcon /> : <InactiveIcon />}
                sx={{ mr: 1 }}
              />
              <Typography variant="body2" color="text.secondary">
                Last updated: {formatDate(updatedAt)}
              </Typography>
            </Box>
          </Box>
          
          <Box>
            <Button
              component={Link}
              to={`/billboards/${id}/edit`}
              variant="contained"
              color="primary"
              startIcon={<EditIcon />}
              sx={{ mr: 1 }}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => setDeleteDialogOpen(true)}
            >
              Delete
            </Button>
          </Box>
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>Location</Typography>
            <Box sx={{ height: 400, width: '100%', borderRadius: 1, overflow: 'hidden', mb: 2 }}>
              <MapContainer 
                center={position} 
                zoom={13} 
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={false}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <Marker position={position}>
                  <Popup>
                    <strong>{permitId}</strong><br />
                    {location?.address}
                  </Popup>
                </Marker>
              </MapContainer>
            </Box>
            
            <Box display="flex" alignItems="center" mb={1}>
              <LocationIcon color="action" sx={{ mr: 1 }} />
              <Typography variant="body1">
                {location?.address || 'No address provided'}
              </Typography>
            </Box>
            
            <Box display="flex" alignItems="center" mb={1}>
              <LocationIcon color="action" sx={{ mr: 1 }} />
              <Typography variant="body2" color="text.secondary">
                Coordinates: {position[1].toFixed(4)}, {position[0].toFixed(4)}
              </Typography>
            </Box>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Permit Information</Typography>
              
              <Box mb={2}>
                <Typography variant="subtitle2" color="text.secondary">Permit ID</Typography>
                <Typography variant="body1">{permitId}</Typography>
              </Box>
              
              <Box mb={2}>
                <Typography variant="subtitle2" color="text.secondary">Owner</Typography>
                <Box display="flex" alignItems="center">
                  <PersonIcon color="action" sx={{ mr: 1, fontSize: 20 }} />
                  <Typography variant="body1">{owner}</Typography>
                </Box>
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="subtitle1" gutterBottom>Validity Period</Typography>
              
              <Box display="flex" alignItems="center" mb={1}>
                <CalendarIcon color="action" sx={{ mr: 1, fontSize: 20 }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">From</Typography>
                  <Typography variant="body1">{formatDate(validFrom)}</Typography>
                </Box>
              </Box>
              
              <Box display="flex" alignItems="center" mb={2}>
                <CalendarIcon color="action" sx={{ mr: 1, fontSize: 20, visibility: 'hidden' }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">To</Typography>
                  <Typography variant="body1">{formatDate(validUntil)}</Typography>
                </Box>
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Box>
                <Typography variant="subtitle2" color="text.secondary">Created At</Typography>
                <Typography variant="body2">{formatDate(createdAt)}</Typography>
              </Box>
            </CardContent>
          </Card>
          
          <Button
            component="a"
            href={`https://www.google.com/maps/dir/?api=1&destination=${position[0]},${position[1]}`}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            fullWidth
            startIcon={<LocationIcon />}
            sx={{ mb: 2 }}
          >
            Get Directions
          </Button>
          
          <Button
            component={Link}
            to={`/billboards/${id}/edit`}
            variant="contained"
            color="primary"
            fullWidth
            startIcon={<EditIcon />}
          >
            Edit Billboard
          </Button>
        </Grid>
      </Grid>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Delete Billboard</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this billboard? This action cannot be undone.</Typography>
          {deleteError && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {deleteError}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => setDeleteDialogOpen(false)}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleDelete} 
            color="error" 
            variant="contained"
            disabled={deleting}
            startIcon={deleting ? <CircularProgress size={20} color="inherit" /> : null}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default BillboardDetails;
