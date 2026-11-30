
import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from './Pages/Home';
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard';

import PrivateRouter from './Components/Autontification/Privateroute';

function App() {
  const [isAuth, setIsAuth] = useState(false);

  return (
    <Routes>
      <Route
        path="/"
        element={<Home isAuth={isAuth} />}
      />

      <Route
        path="/login"
        element={
          isAuth
            ? <Navigate to="/dashboard" replace />
            : <Login setIsAuth={setIsAuth} />
        }
      />

      <Route
        path="/dashboard"
        element={
          <PrivateRouter isAuth={isAuth}>
            <Dashboard setIsAuth={setIsAuth} />
          </PrivateRouter>
        }
      />
    </Routes>
  );
}

export default App;
