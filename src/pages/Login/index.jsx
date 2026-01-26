import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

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
    <div className="min-h-screen w-full flex flex-col md:flex-row font-sans">
      
      {/* --- LADO ESQUERDO (BRANDING/LOGO) --- */}
      {/* Mobile: Topo (padding menor), Desktop: Metade da tela e altura total */}
      <div className="w-full md:w-1/2 bg-[#3D4C4C] flex flex-col items-center justify-center p-10 md:h-screen relative overflow-hidden">
        
        {/* Efeito decorativo de fundo (opcional, círculos sutis) */}
        <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-[#52E88F] rounded-full opacity-5 blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-[#52E88F] rounded-full opacity-5 blur-3xl"></div>

        {/* LOGO GIGANTE */}
        <div className="flex flex-col items-center gap-4 md:gap-6 z-10 animate-fade-in-up">
            {/* Ícone C */}
            <div className="w-20 h-20 md:w-32 md:h-32 bg-[#52E88F] rounded-2xl flex items-center justify-center text-[#3D4C4C] font-bold text-5xl md:text-7xl shadow-2xl">
              C
            </div>
            
            {/* Textos */}
            <div className="text-center">
                <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                    CourseSphere
                </h1>
                <span className="text-sm md:text-lg text-[#52E88F] font-bold uppercase tracking-[0.3em] block mt-2 opacity-90">
                    V-Lab
                </span>
            </div>
        </div>
      </div>

      {/* --- LADO DIREITO (FORMULÁRIO) --- */}
      <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-8 md:p-16 flex-1">
        <div className="w-full max-w-[400px] animate-fade-in">
          
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-[#3D4C4C] text-2xl md:text-3xl font-bold mb-2">
              Acesse a sua conta.
            </h2>
            <p className="text-gray-400 text-sm md:text-base">
              Insira suas credenciais para acessar o painel.
            </p>
          </div>

          {error && (
            <div className="bg-red-100 text-red-500 p-3 rounded-sm mb-6 text-sm font-bold  flex items-center gap-2 flex justify-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <FormField
              label="E-mail"
              id="email"
              type="email"
              placeholder="exemplo@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <FormField
              label="Senha"
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              disabled={loading}
              className="w-full mt-8 bg-[#3D4C4C] text-white font-bold py-3.5 rounded-sm hover:bg-[#2c3838] transition-all shadow-lg hover:shadow-xl"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                   <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                   Entrando...
                </span>
              ) : 'Acessar Plataforma'}
            </Button>
          </form>

        </div>
      </div>

    </div>
  );
};

export default Login;