import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import useAuth from './hooks/useAuth';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DashboardClass from './pages/DashboardClass';


const PrivateRoute = ({ children }) => {
  const { authenticated } = useAuth();
  
  if (!authenticated) {
    return <Navigate to="/" />;
  }

  return children;
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/course/:id" 
            element={
              <PrivateRoute>
                <DashboardClass />
              </PrivateRoute>
            } 
          />
          
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;