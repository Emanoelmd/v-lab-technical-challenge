import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import useAuth from './hooks/useAuth';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard'; // Certifique-se de criar este arquivo básico

// Componente para proteger rotas
const PrivateRoute = ({ children }) => {
  const { authenticated } = useAuth();
  
  // Se não estiver logado, manda de volta pro Login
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
          {/* Rota Pública */}
          <Route path="/" element={<Login />} />

          {/* Rota Privada */}
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } 
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;