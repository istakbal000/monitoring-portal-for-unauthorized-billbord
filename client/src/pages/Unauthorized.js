import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Button, 
  Container, 
  Typography, 
  Paper, 
  useTheme, 
  useMediaQuery 
} from '@mui/material';
import { Lock as LockIcon, Home as HomeIcon } from '@mui/icons-material';

const Unauthorized = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <Container component="main" maxWidth="md">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          py: 4,
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: isMobile ? 3 : 6,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
            borderRadius: 2,
            textAlign: 'center',
          }}
        >
          <Box
            sx={{
              backgroundColor: theme.palette.error.light,
              color: theme.palette.error.contrastText,
              width: 80,
              height: 80,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 3,
            }}
          >
            <LockIcon sx={{ fontSize: 48 }} />
          </Box>

          <Typography 
            component="h1" 
            variant={isMobile ? 'h5' : 'h4'}
            sx={{
              fontWeight: 'bold',
              mb: 2,
              color: theme.palette.text.primary,
            }}
          >
            Access Denied
          </Typography>

          <Typography 
            variant="body1" 
            color="textSecondary"
            sx={{
              mb: 4,
              maxWidth: '600px',
              lineHeight: 1.6,
            }}
          >
            You don't have permission to access this page. Please contact the administrator 
            if you believe this is an error.
          </Typography>

          <Box
            sx={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              gap: 2,
              width: isMobile ? '100%' : 'auto',
            }}
          >
            <Button
              variant="contained"
              color="primary"
              startIcon={<HomeIcon />}
              onClick={handleGoHome}
              fullWidth={isMobile}
              sx={{
                textTransform: 'none',
                py: 1.5,
                px: 4,
                borderRadius: 2,
                fontWeight: 'medium',
              }}
            >
              Go to Homepage
            </Button>
            <Button
              variant="outlined"
              color="primary"
              onClick={handleGoBack}
              fullWidth={isMobile}
              sx={{
                textTransform: 'none',
                py: 1.5,
                px: 4,
                borderRadius: 2,
                fontWeight: 'medium',
              }}
            >
              Go Back
            </Button>
          </Box>

          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Typography 
              variant="body2" 
              color="textSecondary"
              sx={{ mb: 1 }}
            >
              Need help?
            </Typography>
            <Button 
              variant="text" 
              color="primary"
              size="small"
              onClick={() => window.location.href = 'mailto:support@example.com'}
              sx={{
                textTransform: 'none',
                textDecoration: 'underline',
              }}
            >
              Contact Support
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Unauthorized;
