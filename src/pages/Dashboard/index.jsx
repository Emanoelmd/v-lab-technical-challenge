import React from 'react';
import useAuth from '../../hooks/useAuth'; // Se quiser mostrar o nome do usuário
import { useNavigate } from 'react-router-dom';
import Button from '../../components/atoms/Button'; // Reaproveitando seu botão, se tiver

const Dashboard = () => {
  const { user, logout } = useAuth(); // Pegando dados do contexto
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // Ou '/' dependendo da sua rota
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard</h1>
      <p>Bem-vindo ao sistema{user ? `, ${user.name}` : ''}!</p>
      
      <div style={{ marginTop: '20px' }}>
        <h3>Dados do Projeto</h3>
        <p>Aqui você vai listar os itens do seu JSON Server.</p>
      </div>

      <button 
        onClick={handleLogout}
        style={{ marginTop: '20px', padding: '10px', cursor: 'pointer' }}
      >
        Sair
      </button>
    </div>
  );
};

export default Dashboard;