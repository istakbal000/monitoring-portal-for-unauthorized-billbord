import React, { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Box, CircularProgress } from '@mui/material';

const ProtectedRoute = ({ children, roles = [] }) => {
  const { isAuthenticated, hasRole, loading } = useAuth();
  const location = useLocation();
  const [isAuthorized, setIsAuthorized] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      if (!loading) {
        const auth = isAuthenticated();
        
        if (!auth) {
          setIsAuthorized(false);
          return;
        }

        // If no specific roles required, just check authentication
        if (roles.length === 0) {
          setIsAuthorized(true);
          return;
        }

        // Check if user has any of the required roles
        const hasRequiredRole = roles.some(role => hasRole(role));
        setIsAuthorized(hasRequiredRole);
      }
    };

    checkAuth();
  }, [isAuthenticated, hasRole, roles, loading]);

  if (loading || isAuthorized === null) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated()) {
    // Redirect to login with the current location they were trying to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles.length > 0 && !isAuthorized) {
    // Instead of redirecting to /unauthorized, redirect to home page
    return <Navigate to="/" replace />;
  }

  // If authenticated and authorized, render the child routes
  return children ? children : <Outlet />;
};

export default ProtectedRoute;
