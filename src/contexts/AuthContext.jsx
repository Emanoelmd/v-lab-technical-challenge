import { createContext, useState, useEffect } from 'react';
import { authService } from '../services/apiLocal';

export const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // Começamos carregando para verificar o localStorage antes de renderizar a tela
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const recoveredUser = localStorage.getItem('u_token');

    if (recoveredUser) {
      setUser(JSON.parse(recoveredUser));
    }

    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const loggedUser = await authService.login(email, password);
    
    // Salva no estado (memória)
    setUser(loggedUser);
    // Salva no navegador (persistência)
    localStorage.setItem('u_token', JSON.stringify(loggedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('u_token');
  };

  // Enquanto verifica o localStorage, não renderiza nada para evitar "piscada" na tela
  if (loading) {
    return <div className="flex justify-center items-center h-screen">Carregando...</div>;
  }

  return (
    <AuthContext.Provider value={{ authenticated: !!user, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};