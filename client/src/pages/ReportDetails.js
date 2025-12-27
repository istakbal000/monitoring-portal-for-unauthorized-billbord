import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Grid, 
  Card, 
  CardMedia, 
  CardContent, 
  Chip, 
  CircularProgress, 
  Paper, 
  Divider, 
  TextField, 
  Button, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel,
  Alert,
  Container
} from '@mui/material';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import axios from 'axios';
import { format } from 'date-fns';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

const getStatusChipColor = (status) => {
  // (Same function as in Dashboard.js)
  switch (status) {
    case 'Pending': return 'warning';
    case 'Under Investigation': return 'info';
    case 'Resolved': return 'success';
    case 'Rejected': return 'error';
    default: return 'default';
  }
};

const ReportDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState('');
  const [commentError, setCommentError] = useState('');

  const fetchReport = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get(`/reports/${id}`);
      setReport(response.data);
      setStatus(response.data.status);
    } catch (error) {
      console.error('Failed to fetch report:', error);
      setError('Failed to load report. Please try again later.');
      if (error.response?.status === 404) {
        setError('Report not found');
      } else if (error.response?.status === 401) {
        setError('Please log in to view this report');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [id]);

  const handleCommentSubmit = async () => {
    if (!comment.trim()) return;
    try {
      await api.post(`/reports/${id}/comments`, { content: comment });
      setComment('');
      fetchReport(); // Re-fetch to show the new comment
    } catch (error) {
      console.error('Failed to post comment:', error);
    }
  };

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    try {
      await api.put(`/reports/${id}`, { status: newStatus });
      fetchReport(); // Re-fetch to show status update comment
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={3}>
        <Typography color="error" variant="h6">{error}</Typography>
        <Button 
          variant="contained" 
          color="primary" 
          onClick={() => navigate('/dashboard')}
          sx={{ mt: 2 }}
        >
          Back to Dashboard
        </Button>
      </Box>
    );
  }

  if (!report) {
    return (
      <Box p={3}>
        <Typography variant="h6">Report not found</Typography>
        <Button 
          variant="contained" 
          color="primary" 
          onClick={() => navigate('/dashboard')}
          sx={{ mt: 2 }}
        >
          Back to Dashboard
        </Button>
      </Box>
    );
  }

  const position = [report.location.coordinates[1], report.location.coordinates[0]];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>{report.title}</Typography>
      <Grid container spacing={3}>
        {/* Left side: Image and Map */}
        <Grid item xs={12} md={7}>
          <Card sx={{ mb: 3 }}>
            <CardMedia
              component="img"
              height="400"
              image={report.imageUrl}
              alt={`Image for ${report.title}`}
            />
          </Card>
          <Paper sx={{ height: '400px', width: '100%' }}>
            <MapContainer center={position} zoom={15} style={{ height: '100%', width: '100%' }}>
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <Marker position={position}>
                <Popup>{report.location.address}</Popup>
              </Marker>
            </MapContainer>
          </Paper>
        </Grid>

        {/* Right side: Details and Comments */}
        <Grid item xs={12} md={5}>
          <Card>
            <CardContent>
              <Typography variant="h6">Report Details</Typography>
              <Divider sx={{ my: 1 }} />
              <Typography><strong>Status:</strong> <Chip label={report.status} color={getStatusChipColor(report.status)} size="small" /></Typography>
              <Typography><strong>Priority:</strong> {report.priority}</Typography>
              <Typography><strong>Reported by:</strong> {report.reporter?.name || 'N/A'}</Typography>
              <Typography><strong>Reported on:</strong> {format(new Date(report.createdAt), 'PPpp')}</Typography>
              <Typography><strong>Address:</strong> {report.location.address}</Typography>
              <Divider sx={{ my: 2 }} />
              <Typography variant="body1">{report.description}</Typography>
            </CardContent>
          </Card>

          {['admin', 'inspector'].includes(user.role) && (
            <Card sx={{ mt: 3 }}>
              <CardContent>
                <Typography variant="h6">Update Status</Typography>
                <FormControl fullWidth sx={{ mt: 2 }}>
                  <InputLabel>Status</InputLabel>
                  <Select value={status} label="Status" onChange={handleStatusChange}>
                    <MenuItem value="Pending">Pending</MenuItem>
                    <MenuItem value="Under Investigation">Under Investigation</MenuItem>
                    <MenuItem value="Resolved">Resolved</MenuItem>
                    <MenuItem value="Rejected">Rejected</MenuItem>
                  </Select>
                </FormControl>
              </CardContent>
            </Card>
          )}

          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6">Comments & History</Typography>
              <Box sx={{ mt: 2, maxHeight: 300, overflowY: 'auto' }}>
                {report.comments.map((c) => (
                  <Paper key={c._id} sx={{ p: 2, mb: 1, bgcolor: c.isStatusUpdate ? '#f0f4f8' : 'background.paper' }}>
                    <Typography variant="body2">{c.content}</Typography>
                    <Typography variant="caption" color="textSecondary">
                      - {c.author.name} on {format(new Date(c.createdAt), 'PPpp')}
                    </Typography>
                  </Paper>
                ))}
              </Box>
              <Box sx={{ mt: 2 }}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Add a comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <Button variant="contained" sx={{ mt: 1 }} onClick={handleCommentSubmit}>Submit</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ReportDetails;
