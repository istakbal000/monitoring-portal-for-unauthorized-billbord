import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import theme from './theme';
import MainLayout from './components/layout/MainLayout';

// Import your pages here
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import PublicDashboard from './pages/PublicDashboard';
import PermittedBillboards from './pages/PermittedBillboards';
import AddBillboard from './pages/AddBillboard';
import EditBillboard from './pages/EditBillboard';
import BillboardDetails from './pages/BillboardDetails';
import AdminDashboard from './pages/admin/Dashboard';
import NewReport from './pages/NewReport';
import ReportDetails from './pages/ReportDetails';

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<PublicDashboard />} />

            {/* Main Layout Wrapper */}
            <Route element={<MainLayout />}>
              {/* Dashboard and User Routes */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/billboards" element={<PermittedBillboards />} />
              <Route path="/billboards/add" element={<AddBillboard />} />
              <Route path="/billboards/:id" element={<BillboardDetails />} />
              <Route path="/billboards/edit/:id" element={<EditBillboard />} />
              
              {/* Report Routes */}
              <Route path="/reports/new" element={<NewReport />} />
              <Route path="/reports/:id" element={<ReportDetails />} />

              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<div>User Management</div>} />
              <Route path="/admin/reports" element={<div>Reports Management</div>} />
              <Route path="/admin/settings" element={<div>Admin Settings</div>} />
            </Route>

            {/* 404 Not Found */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
