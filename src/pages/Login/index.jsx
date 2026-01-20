import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

// Import's componentes
import FormField from '../../components/molecules/FormField';
import Button from '../../components/atoms/Button';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError('Email ou senha inválidos.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#52E88F] font-sans">
      <div className="bg-white p-10 w-full max-w-[400px] rounded shadow-lg flex flex-col">
        
        <h2 className="text-[#444B56] text-2xl font-bold text-center mb-8">
          Acesse a sua Conta
        </h2>

        {error && (
          <p className="text-red-500 text-sm text-center mb-4 font-medium">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <FormField
            label="E-mail"
            id="email"
            type="email"
            placeholder="Digite o seu e-mail..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <FormField
            label="Senha"
            id="password"
            type="password"
            placeholder="Digite a sua senha..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button
            type="submit"
            disabled={loading}
            className="w-[120px] mx-auto block mt-10"
          >
            {loading ? '...' : 'Entrar'}
          </Button>
        </form>

      </div>
    </div>
  );
};

export default Login;