import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ErrorBoundary from './components/common/ErrorBoundary';
import Home from './pages/Home';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import EmployerDashboard from './components/dashboard/EmployerDashboard';
import JobSeekerDashboard from './components/dashboard/JobSeekerDashboard';
import JobList from './components/jobs/JobList';
import JobDetails from './components/jobs/JobDetails';
import PostJob from './components/jobs/PostJob';
import Profile from './components/profile/Profile';
import Pages from './pages/Pages';
import Company from './pages/Company';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import ProtectedRoute from './components/common/ProtectedRoute';

function AppRoutes() {
  const { user } = useAuth();
  
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/jobs" element={<JobList />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
      <Route path="/pages" element={<Pages />} />
      <Route path="/company" element={<Company />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/contact" element={<Contact />} />
      
      <Route path="/employer/dashboard" element={
        <ProtectedRoute requiredRole="ROLE_EMPLOYER">
          <EmployerDashboard />
        </ProtectedRoute>
      } />
      
      <Route path="/employer/post-job" element={
        <ProtectedRoute requiredRole="ROLE_EMPLOYER">
          <PostJob />
        </ProtectedRoute>
      } />
      
      <Route path="/jobseeker/dashboard" element={
        <ProtectedRoute requiredRole="ROLE_JOB_SEEKER">
          <JobSeekerDashboard />
        </ProtectedRoute>
      } />
      
      <Route path="/profile" element={
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      } />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

function AppContent() {
  const { theme } = useTheme();

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      <ToastProvider>
        <ErrorBoundary>
          <AuthProvider>
            <Router>
              <div className="App">
                <Navbar />
                <AppRoutes />
                <Footer />
              </div>
            </Router>
          </AuthProvider>
        </ErrorBoundary>
      </ToastProvider>
    </MuiThemeProvider>
  );
}

export default App;
