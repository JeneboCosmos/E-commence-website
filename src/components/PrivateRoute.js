import React from 'react';
import { Route, Redirect } from 'react-router-dom';

// Utility function to check if the user is authenticated
const isAuthenticated = () => {
  // Check for the token in localStorage
  return !!localStorage.getItem('token');
};

const PrivateRoute = ({ component: Component, ...rest }) => {
  const authenticated = isAuthenticated();

  return (
    <Route
      {...rest}
      render={(props) =>
        authenticated ? (
          <Component {...props} />
        ) : (
          <Redirect to="/login" />
        )
      }
    />
  );
};

export default PrivateRoute;
