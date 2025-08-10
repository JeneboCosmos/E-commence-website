import React from 'react';
import { Route, Redirect } from 'react-router-dom';

// Utility function to check if the user is authenticated
const isAuthenticated = () => {
  // Check for the token in localStorage
  return !!localStorage.getItem('token');
};

// Utility function to get the user's role
const getUserRole = () => {
  // Get the user's role from localStorage or a state management store
  return localStorage.getItem('role');
};

const AdminRoute = ({ component: Component, ...rest }) => {
  const authenticated = isAuthenticated();
  const userRole = getUserRole();

  return (
    <Route
      {...rest}
      render={(props) =>
        authenticated && userRole === 'admin' ? (
          <Component {...props} />
        ) : (
          <Redirect to="/login" />
        )
      }
    />
  );
};

export default AdminRoute;
