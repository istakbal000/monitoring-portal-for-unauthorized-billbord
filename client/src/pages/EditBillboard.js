import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Container, 
  Typography, 
  TextField, 
  Button, 
  Grid, 
  Box, 
  Paper, 
  FormControl, 
  FormLabel, 
  RadioGroup, 
  FormControlLabel, 
  Radio, 
  CircularProgress,
  Alert
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { billboardApi } from '../services/api';

const EditBillboard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});
  
  const [formData, setFormData] = useState({
    permitId: '',
    owner: '',
    location: {
      type: 'Point',
      coordinates: ['', ''],
      address: ''
    },
    validFrom: '',
    validUntil: '',
    isActive: true
  });

  useEffect(() => {
    const fetchBillboard = async () => {
      try {
        const response = await billboardApi.getById(id);
        const billboard = response.data;
        
        // Format dates for the date input fields
        const formatDateForInput = (dateString) => {
          if (!dateString) return '';
          const date = new Date(dateString);
          return date.toISOString().split('T')[0];
        };
        
        setFormData({
          ...billboard,
          validFrom: formatDateForInput(billboard.validFrom),
          validUntil: formatDateForInput(billboard.validUntil)
        });
        setLoading(false);
      } catch (err) {
        console.error('Error fetching billboard:', err);
        setError('Failed to load billboard data');
        setLoading(false);
      }
    };

    fetchBillboard();
  }, [id]);

  const validate = () => {
    const newErrors = {};
    
    if (!formData.permitId.trim()) newErrors.permitId = 'Permit ID is required';
    if (!formData.owner.trim()) newErrors.owner = 'Owner name is required';
    if (!formData.location?.address?.trim()) newErrors.address = 'Address is required';
    if (!formData.location?.coordinates?.[0]) newErrors.longitude = 'Longitude is required';
    if (!formData.location?.coordinates?.[1]) newErrors.latitude = 'Latitude is required';
    if (!formData.validFrom) newErrors.validFrom = 'Start date is required';
    if (!formData.validUntil) newErrors.validUntil = 'End date is required';
    
    // Validate dates
    if (formData.validFrom && formData.validUntil) {
      const startDate = new Date(formData.validFrom);
      const endDate = new Date(formData.validUntil);
      
      if (endDate <= startDate) {
        newErrors.validUntil = 'End date must be after start date';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      
      if (parent === 'location' && child === 'coordinates') {
        const [index] = name.split('.').slice(1);
        const coordIndex = parseInt(index, 10);
        const newCoordinates = [...formData.location.coordinates];
        newCoordinates[coordIndex] = value;
        
        setFormData({
          ...formData,
          location: {
            ...formData.location,
            coordinates: newCoordinates
          }
        });
      } else {
        setFormData({
          ...formData,
          [parent]: {
            ...formData[parent],
            [child]: value
          }
        });
      }
    } else {
      setFormData({
        ...formData,
        [name]: name === 'isActive' ? value === 'true' : value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    try {
      setSubmitting(true);
      
      // Convert coordinates to numbers
      const billboardData = {
        ...formData,
        location: {
          ...formData.location,
          coordinates: formData.location.coordinates.map(Number)
        }
      };
      
      await billboardApi.update(id, billboardData);
      navigate(`/billboards/${id}`, { replace: true });
    } catch (err) {
      console.error('Error updating billboard:', err);
      setError(err.response?.data?.message || 'Failed to update billboard');
    } finally {
      setSubmitting(false);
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
        <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={() => navigate(-1)}
        >
          Go Back
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Box mb={4}>
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={() => navigate(-1)}
          sx={{ mb: 2 }}
        >
          Back to Billboards
        </Button>
        
        <Typography variant="h4" component="h1" gutterBottom>
          Edit Billboard
        </Typography>
      </Box>
      
      <Paper elevation={3} sx={{ p: 4 }}>
        <form onSubmit={handleSubmit}>
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Permit ID"
                name="permitId"
                value={formData.permitId}
                onChange={handleChange}
                error={!!errors.permitId}
                helperText={errors.permitId}
                margin="normal"
                required
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Owner"
                name="owner"
                value={formData.owner}
                onChange={handleChange}
                error={!!errors.owner}
                helperText={errors.owner}
                margin="normal"
                required
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                name="location.address"
                value={formData.location?.address || ''}
                onChange={handleChange}
                error={!!errors.address}
                helperText={errors.address}
                margin="normal"
                required
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Longitude"
                name="location.coordinates.0"
                type="number"
                value={formData.location?.coordinates?.[0] || ''}
                onChange={handleChange}
                error={!!errors.longitude}
                helperText={errors.longitude || 'e.g., 77.1025'}
                margin="normal"
                required
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Latitude"
                name="location.coordinates.1"
                type="number"
                value={formData.location?.coordinates?.[1] || ''}
                onChange={handleChange}
                error={!!errors.latitude}
                helperText={errors.latitude || 'e.g., 28.7041'}
                margin="normal"
                required
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Valid From"
                name="validFrom"
                type="date"
                value={formData.validFrom || ''}
                onChange={handleChange}
                InputLabelProps={{
                  shrink: true,
                }}
                error={!!errors.validFrom}
                helperText={errors.validFrom}
                margin="normal"
                required
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Valid Until"
                name="validUntil"
                type="date"
                value={formData.validUntil || ''}
                onChange={handleChange}
                InputLabelProps={{
                  shrink: true,
                }}
                error={!!errors.validUntil}
                helperText={errors.validUntil}
                margin="normal"
                required
              />
            </Grid>
            
            <Grid item xs={12}>
              <FormControl component="fieldset" margin="normal">
                <FormLabel component="legend">Status</FormLabel>
                <RadioGroup
                  row
                  name="isActive"
                  value={formData.isActive.toString()}
                  onChange={handleChange}
                >
                  <FormControlLabel 
                    value="true" 
                    control={<Radio />} 
                    label="Active" 
                  />
                  <FormControlLabel 
                    value="false" 
                    control={<Radio />} 
                    label="Inactive" 
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} sx={{ mt: 2 }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={submitting}
                fullWidth
                size="large"
                sx={{ py: 1.5 }}
              >
                {submitting ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Update Billboard'
                )}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};

export default EditBillboard;
