import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, hasRole, loading } = useAuth();

  console.log('🛡️ ProtectedRoute check:', {
    user: user?.username,
    requiredRole,
    hasRole: requiredRole ? hasRole(requiredRole) : true,
    loading
  });

  if (loading) {
    console.log('🔄 Auth loading, showing spinner...');
    return <LoadingSpinner />;
  }

  if (!user) {
    console.log('❌ No user found, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && !hasRole(requiredRole)) {
    console.log('❌ User lacks required role, redirecting to home');
    return <Navigate to="/" replace />;
  }

  console.log('✅ Access granted');
  return children;
};

export default ProtectedRoute;
