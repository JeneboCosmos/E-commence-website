// ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const id = localStorage.getItem('id');

  if (!token || !id) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
