import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Grid, 
  Button, 
  Switch, 
  FormControlLabel, 
  TextField, 
  Divider, 
  useTheme, 
  useMediaQuery,
  Alert,
  CircularProgress,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  FormHelperText,
} from '@mui/material';
import { 
  Save as SaveIcon,
  Language as LanguageIcon,
  Notifications as NotificationsIcon,
  Security as SecurityIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Close as CloseIcon,
  Check as CheckIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

// Tab panel component
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`settings-tabpanel-${index}`}
      aria-labelledby={`settings-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `settings-tab-${index}`,
    'aria-controls': `settings-tabpanel-${index}`,
  };
}

const Settings = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user } = useAuth();
  
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [twoFADialogOpen, setTwoFADialogOpen] = useState(false);
  const [twoFACode, setTwoFACode] = useState('');
  const [twoFAError, setTwoFAError] = useState('');
  
  // Settings state
  const [settings, setSettings] = useState({
    // General
    language: 'en',
    theme: 'light',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    
    // Notifications
    emailNotifications: true,
    pushNotifications: true,
    marketingEmails: false,
    
    // Security
    twoFactorAuth: false,
    loginAlerts: true,
    activityLogs: true,
    
    // Privacy
    profileVisibility: 'public',
    dataSharing: false,
    
    // Account
    deactivateAccount: false,
  });

  // Load user settings
  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        // TODO: Load user settings from API
        // const userSettings = await api.getUserSettings();
        // setSettings(prev => ({ ...prev, ...userSettings }));
      } catch (err) {
        setError('Failed to load settings');
      } finally {
        setLoading(false);
      }
    };
    
    loadSettings();
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleSettingChange = (name) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setSettings(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveSettings = async () => {
    try {
      setLoading(true);
      setError('');
      setSuccess('');
      
      // TODO: Save settings to API
      // await api.updateUserSettings(settings);
      
      setSuccess('Settings saved successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const handleEnable2FA = async () => {
    try {
      // TODO: Enable 2FA API call
      // await api.enableTwoFactorAuth();
      setTwoFADialogOpen(true);
    } catch (err) {
      setError('Failed to enable two-factor authentication');
    }
  };

  const handleDisable2FA = async () => {
    try {
      // TODO: Disable 2FA API call
      // await api.disableTwoFactorAuth();
      setSettings(prev => ({ ...prev, twoFactorAuth: false }));
      setSuccess('Two-factor authentication disabled');
    } catch (err) {
      setError('Failed to disable two-factor authentication');
    }
  };

  const handleVerify2FA = async () => {
    try {
      setTwoFAError('');
      // TODO: Verify 2FA code
      // await api.verifyTwoFactorAuth(twoFACode);
      setSettings(prev => ({ ...prev, twoFactorAuth: true }));
      setTwoFADialogOpen(false);
      setSuccess('Two-factor authentication enabled successfully!');
    } catch (err) {
      setTwoFAError('Invalid verification code. Please try again.');
    }
  };

  const handleDeleteAccount = async () => {
    try {
      setLoading(true);
      // TODO: Delete account API call
      // await api.deleteAccount();
      // Redirect to home or login page after deletion
    } catch (err) {
      setError('Failed to delete account. Please try again.');
    } finally {
      setLoading(false);
      setDeleteDialogOpen(false);
    }
  };

  // Available languages
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
  ];

  return (
    <Box sx={{ p: isMobile ? 2 : 3 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
        Settings
      </Typography>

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

      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            aria-label="settings tabs"
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab icon={<LanguageIcon />} label="General" {...a11yProps(0)} />
            <Tab icon={<NotificationsIcon />} label="Notifications" {...a11yProps(1)} />
            <Tab icon={<SecurityIcon />} label="Security" {...a11yProps(2)} />
            <Tab label="Privacy" {...a11yProps(3)} />
            <Tab label="Account" {...a11yProps(4)} />
          </Tabs>
        </Box>

        {/* General Settings */}
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel id="language-label">Language</InputLabel>
                <Select
                  labelId="language-label"
                  value={settings.language}
                  label="Language"
                  onChange={handleSettingChange('language')}
                >
                  {languages.map((lang) => (
                    <MenuItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel id="theme-label">Theme</InputLabel>
                <Select
                  labelId="theme-label"
                  value={settings.theme}
                  label="Theme"
                  onChange={handleSettingChange('theme')}
                >
                  <MenuItem value="light">Light</MenuItem>
                  <MenuItem value="dark">Dark</MenuItem>
                  <MenuItem value="system">System Default</MenuItem>
                </Select>
              </FormControl>

              <TextField
                fullWidth
                label="Timezone"
                value={settings.timezone}
                onChange={handleSettingChange('timezone')}
                select
                sx={{ mb: 3 }}
              >
                <MenuItem value={settings.timezone}>{settings.timezone}</MenuItem>
                <MenuItem value="UTC">UTC</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Notification Settings */}
        <TabPanel value={tabValue} index={1}>
          <List>
            <ListItem>
              <ListItemText 
                primary="Email Notifications" 
                secondary="Receive email notifications for important updates" 
              />
              <ListItemSecondaryAction>
                <Switch
                  edge="end"
                  checked={settings.emailNotifications}
                  onChange={handleSettingChange('emailNotifications')}
                />
              </ListItemSecondaryAction>
            </ListItem>
            
            <Divider />
            
            <ListItem>
              <ListItemText 
                primary="Push Notifications" 
                secondary="Receive push notifications on this device" 
              />
              <ListItemSecondaryAction>
                <Switch
                  edge="end"
                  checked={settings.pushNotifications}
                  onChange={handleSettingChange('pushNotifications')}
                />
              </ListItemSecondaryAction>
            </ListItem>
            
            <Divider />
            
            <ListItem>
              <ListItemText 
                primary="Marketing Emails" 
                secondary="Receive emails about new features and promotions" 
              />
              <ListItemSecondaryAction>
                <Switch
                  edge="end"
                  checked={settings.marketingEmails}
                  onChange={handleSettingChange('marketingEmails')}
                />
              </ListItemSecondaryAction>
            </ListItem>
          </List>
        </TabPanel>

        {/* Security Settings */}
        <TabPanel value={tabValue} index={2}>
          <List>
            <ListItem>
              <ListItemText 
                primary="Two-Factor Authentication" 
                secondary="Add an extra layer of security to your account" 
              />
              <ListItemSecondaryAction>
                {settings.twoFactorAuth ? (
                  <Button 
                    variant="outlined" 
                    color="error"
                    onClick={handleDisable2FA}
                    disabled={loading}
                  >
                    Disable 2FA
                  </Button>
                ) : (
                  <Button 
                    variant="contained" 
                    onClick={handleEnable2FA}
                    disabled={loading}
                  >
                    Enable 2FA
                  </Button>
                )}
              </ListItemSecondaryAction>
            </ListItem>
            
            <Divider />
            
            <ListItem>
              <ListItemText 
                primary="Login Alerts" 
                secondary="Get notified when there's a new login to your account" 
              />
              <ListItemSecondaryAction>
                <Switch
                  edge="end"
                  checked={settings.loginAlerts}
                  onChange={handleSettingChange('loginAlerts')}
                />
              </ListItemSecondaryAction>
            </ListItem>
            
            <Divider />
            
            <ListItem>
              <ListItemText 
                primary="Activity Logs" 
                secondary="Keep track of important account activities" 
              />
              <ListItemSecondaryAction>
                <Switch
                  edge="end"
                  checked={settings.activityLogs}
                  onChange={handleSettingChange('activityLogs')}
                />
              </ListItemSecondaryAction>
            </ListItem>
          </List>
        </TabPanel>

        {/* Privacy Settings */}
        <TabPanel value={tabValue} index={3}>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel id="privacy-label">Profile Visibility</InputLabel>
            <Select
              labelId="privacy-label"
              value={settings.profileVisibility}
              label="Profile Visibility"
              onChange={handleSettingChange('profileVisibility')}
            >
              <MenuItem value="public">Public</MenuItem>
              <MenuItem value="private">Private</MenuItem>
              <MenuItem value="friends">Friends Only</MenuItem>
            </Select>
            <FormHelperText>
              Control who can see your profile and activity
            </FormHelperText>
          </FormControl>
          
          <FormControlLabel
            control={
              <Switch
                checked={settings.dataSharing}
                onChange={handleSettingChange('dataSharing')}
              />
            }
            label="Allow data sharing for analytics"
            sx={{ mb: 2, display: 'block' }}
          />
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            We use this data to improve our services. Your data is anonymized and never shared with third parties.
          </Typography>
        </TabPanel>

        {/* Account Settings */}
        <TabPanel value={tabValue} index={4}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              Danger Zone
            </Typography>
            <Paper variant="outlined" sx={{ p: 2, borderColor: 'error.main' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="subtitle1">Deactivate Account</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Your account will be deactivated and your data will be hidden from other users.
                  </Typography>
                </Box>
                <Button 
                  variant="outlined" 
                  color="error"
                  onClick={() => setDeleteDialogOpen(true)}
                  disabled={loading}
                  startIcon={<DeleteIcon />}
                >
                  Delete Account
                </Button>
              </Box>
            </Paper>
          </Box>
          
          <Box>
            <Typography variant="h6" gutterBottom>
              Export Data
            </Typography>
            <Button 
              variant="outlined" 
              color="primary"
              sx={{ mr: 2 }}
            >
              Export My Data
            </Button>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Download a copy of your personal data.
            </Typography>
          </Box>
        </TabPanel>
      </Box>

      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
          onClick={handleSaveSettings}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save Changes'}
        </Button>
      </Box>

      {/* 2FA Verification Dialog */}
      <Dialog open={twoFADialogOpen} onClose={() => setTwoFADialogOpen(false)}>
        <DialogTitle>Enable Two-Factor Authentication</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Scan the QR code with your authenticator app and enter the verification code below.
          </DialogContentText>
          <Box sx={{ textAlign: 'center', my: 3 }}>
            {/* TODO: Display QR code */}
            <Box sx={{ 
              width: 200, 
              height: 200, 
              bgcolor: 'action.hover', 
              mx: 'auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2
            }}>
              <Typography color="text.secondary">QR Code</Typography>
            </Box>
            <Typography variant="caption" color="text.secondary">
              Or enter this code manually: <strong>JBSWY3DPEHPK3PXP</strong>
            </Typography>
          </Box>
          <TextField
            autoFocus
            margin="dense"
            label="Verification Code"
            type="text"
            fullWidth
            variant="outlined"
            value={twoFACode}
            onChange={(e) => setTwoFACode(e.target.value)}
            error={!!twoFAError}
            helperText={twoFAError}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTwoFADialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={handleVerify2FA} 
            variant="contained"
            disabled={!twoFACode || twoFACode.length < 6}
          >
            Verify & Activate
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Account Confirmation Dialog */}
      <Dialog 
        open={deleteDialogOpen} 
        onClose={() => !loading && setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Account</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete your account? This action cannot be undone. 
            All your data will be permanently removed from our servers.
          </DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            label="Type 'DELETE' to confirm"
            type="text"
            fullWidth
            variant="outlined"
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => setDeleteDialogOpen(false)} 
            disabled={loading}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleDeleteAccount} 
            color="error"
            variant="contained"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <DeleteIcon />}
          >
            {loading ? 'Deleting...' : 'Delete Account'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Settings;
