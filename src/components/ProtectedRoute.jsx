import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, requiredRole = null, allowedRoles = null }) => {
  const { isAuthenticated, hasPermission, loading, user } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dental-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check role-based access
  let hasAccess = true;
  let requiredRoles = [];

  if (requiredRole) {
    hasAccess = hasPermission(requiredRole);
    requiredRoles = [requiredRole];
  } else if (allowedRoles && allowedRoles.length > 0) {
    hasAccess = allowedRoles.includes(user?.role);
    requiredRoles = allowedRoles;
  }

  if (!hasAccess) {
    return (
      <div className="access-denied">
        <div className="access-denied-content">
          <i className="fas fa-exclamation-triangle"></i>
          <h2>Access Denied</h2>
          <p>You don't have permission to access this page.</p>
          <p>Required role(s): <strong>{requiredRoles.join(', ')}</strong></p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;

