import * as React from 'react';
import {Routes, Route, Link, Outlet, Navigate} from "react-router";
import Home from './Pages/Home';
import Dashboard from './Pages/Dashboard';
import Login from './Pages/Login';
import PrivateRoute from './Components/Autontification/Privateroute';
function App() {
  const isAuth = false; // exemple simplifié

  return(
    <>
    <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route
    path="/dashboard"
    element={
      <PrivateRoute isAuth={isAuth}>
        <Dashboard />
      </PrivateRoute>
    }
  />
</Routes>
    </>
  )
  }

export default App;
 
