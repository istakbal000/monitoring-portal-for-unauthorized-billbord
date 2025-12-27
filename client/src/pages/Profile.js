import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Avatar, 
  Button, 
  TextField, 
  Divider, 
  Grid, 
  useTheme, 
  useMediaQuery,
  IconButton,
  InputAdornment,
  FormControlLabel,
  Switch,
  Alert,
  CircularProgress
} from '@mui/material';
import { 
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Email as EmailIcon,
  Person as PersonIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Visibility,
  VisibilityOff
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user } = useAuth();
  
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    notifications: user?.notifications || true,
    emailNotifications: user?.emailNotifications || true,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      // TODO: Implement profile update API call
      // await api.updateProfile(formData);
      
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      // Refresh user data
      // const updatedUser = await api.getUser();
      // updateUser(updatedUser);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    // Reset form to original user data
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
      notifications: user?.notifications || true,
      emailNotifications: user?.emailNotifications || true,
    });
    setIsEditing(false);
    setError('');
    setSuccess('');
  };

  const renderEditableField = (label, name, type = 'text', icon, required = false) => (
    <Box sx={{ mb: 3 }}>
      <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
        {label} {required && <span style={{ color: theme.palette.error.main }}>*</span>}
      </Typography>
      <TextField
        fullWidth
        variant="outlined"
        name={name}
        type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
        value={formData[name]}
        onChange={handleChange}
        disabled={!isEditing}
        InputProps={{
          startAdornment: icon && (
            <InputAdornment position="start">
              {icon}
            </InputAdornment>
          ),
          endAdornment: type === 'password' && isEditing && (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setShowPassword(!showPassword)}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
          sx: { borderRadius: 2 },
        }}
      />
    </Box>
  );

  return (
    <Box sx={{ p: isMobile ? 2 : 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          My Profile
        </Typography>
        {!isEditing ? (
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </Button>
        ) : (
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<CancelIcon />}
              onClick={handleCancel}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </Box>
        )}
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}
      
      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {success}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, height: '100%' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
              <Avatar
                src={user?.avatar}
                sx={{
                  width: 120,
                  height: 120,
                  mb: 2,
                  border: `3px solid ${theme.palette.primary.main}`,
                }}
              >
                {user?.name?.charAt(0) || 'U'}
              </Avatar>
              <Typography variant="h6" align="center" gutterBottom>
                {user?.name || 'User Name'}
              </Typography>
              <Typography variant="body2" color="text.secondary" align="center">
                {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'User'}
              </Typography>
              
              {isEditing && (
                <Button
                  variant="outlined"
                  size="small"
                  sx={{ mt: 2 }}
                  disabled={loading}
                >
                  Change Photo
                </Button>
              )}
            </Box>

            <Divider sx={{ my: 2 }} />
            
            <Box>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Member Since
              </Typography>
              <Typography variant="body2" sx={{ mb: 3 }}>
                {new Date(user?.createdAt || new Date()).toLocaleDateString()}
              </Typography>
              
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Last Login
              </Typography>
              <Typography variant="body2">
                {new Date(user?.lastLogin || new Date()).toLocaleString()}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
              Personal Information
            </Typography>
            
            <form onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  {renderEditableField('Full Name', 'name', 'text', <PersonIcon />, true)}
                </Grid>
                <Grid item xs={12} md={6}>
                  {renderEditableField('Email', 'email', 'email', <EmailIcon />, true)}
                </Grid>
                <Grid item xs={12} md={6}>
                  {renderEditableField('Phone Number', 'phone', 'tel', <PhoneIcon />)}
                </Grid>
                <Grid item xs={12}>
                  {renderEditableField('Address', 'address', 'text', <LocationIcon />)}
                </Grid>
              </Grid>
            </form>
          </Paper>

          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
              Change Password
            </Typography>
            
            {renderEditableField('Current Password', 'currentPassword', 'password')}
            {renderEditableField('New Password', 'newPassword', 'password')}
            {renderEditableField('Confirm New Password', 'confirmPassword', 'password')}
            
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 2 }}>
              Leave password fields empty to keep current password
            </Typography>
          </Paper>

          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
              Notification Settings
            </Typography>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.notifications}
                    onChange={handleChange}
                    name="notifications"
                    color="primary"
                    disabled={!isEditing}
                  />
                }
                label="Enable Notifications"
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.emailNotifications}
                    onChange={handleChange}
                    name="emailNotifications"
                    color="primary"
                    disabled={!isEditing}
                  />
                }
                label="Email Notifications"
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;
