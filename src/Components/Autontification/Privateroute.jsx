
import React from 'react';
import { Navigate } from 'react-router-dom';

function PrivateRouter({ isAuth, children }) {
  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default PrivateRouter;
