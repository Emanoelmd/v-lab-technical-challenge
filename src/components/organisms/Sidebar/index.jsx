import React from 'react';
import useAuth from '../../../hooks/useAuth';
import Button from '../../atoms/Button';

const Sidebar = () => {
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 bg-[#52E88F] h-screen fixed left-0 top-0 flex flex-col justify-between p-6 shadow-xl z-20">
      
      <div>
        <h1 className="text-2xl font-bold text-[#444B56] mb-10">CourseSphere</h1>
        <nav className="flex flex-col gap-4">
          
          <Button 
            className="flex items-center gap-3 bg-transparent text-[#444B56] font-bold hover:opacity-70 transition-opacity text-left p-0 shadow-none hover:bg-transparent"
          >
            <span className="w-3 h-3 rounded-full bg-white"></span>
            Meus Cursos
          </Button>
        </nav>
      </div>

      <div className="bg-[#E0F8F1] bg-opacity-40 p-3 rounded-lg flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-300 flex-shrink-0"></div>
        
        <div className="flex-1 min-w-0 overflow-hidden">
          <p className="text-sm font-bold text-[#444B56] truncate">
            {user?.name || 'Usuário'}
          </p>
          <p className="text-xs text-[#444B56] truncate">
            {user?.email}
          </p>
        </div>

        <Button 
          onClick={logout}
          className="text-xs font-bold bg-[#2C3E50] text-[#444B56] px-2 py-1 rounded hover:bg-gray-800 transition-colors shadow-none w-auto"
          title="Sair"
        >
          Sair
        </Button>
      </div>

    </aside>
  );
};

export default Sidebar;