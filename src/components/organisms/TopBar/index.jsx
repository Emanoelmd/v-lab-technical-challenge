import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import Button from '../../atoms/Button';
import SearchBar from '../../molecules/SearchBar';
import useAuth from '../../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../../services/apiLocal';

const TopBar = ({ onSearch, buttonLabel, onButtonClick, userRole }) => {

  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  
  const [notifications, setNotifications] = useState([]);
  const [loadingNotifs, setLoadingNotifs] = useState(false);
  
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      if (user) {
        try {
          setLoadingNotifs(true);
          const data = await authService.getUserNotifications(user.id);
          setNotifications(data);
        } catch (error) {
          console.error("Erro ao buscar notificações", error);
        } finally {
          setLoadingNotifs(false);
        }
      }
    };
    fetchNotifications();
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    if(logout) logout();
    navigate('/');
  };

  const handleDismissNotification = (event, courseId) => {
    event.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== courseId));
  };

  return (
    <header className="bg-[#3D4C4C] h-16 md:h-20 px-4 md:px-8 flex items-center justify-between shadow-md border-b border-[#2c3838] z-40 relative">
      
      {showMobileSearch && (
        <div className="absolute inset-0 bg-[#3D4C4C] z-50 flex items-center px-4 animate-fade-in gap-3">
            <div className="flex-1">
                <SearchBar 
                    placeholder="Buscar..." 
                    onSearch={onSearch}
                    autoFocus
                />
            </div>
            <button 
                onClick={() => setShowMobileSearch(false)}
                className="text-gray-300 hover:text-white font-bold text-sm p-2"
            >
                Cancelar
            </button>
        </div>
      )}

      <div className={`flex items-center gap-3 md:gap-4 ${showMobileSearch ? 'invisible' : 'visible'}`}>
        <div className="w-8 h-8 md:w-10 md:h-10 bg-[#52E88F] rounded-lg flex items-center justify-center text-[#3D4C4C] font-bold text-lg md:text-xl shadow-inner flex-shrink-0">
          C
        </div>
        <div className="hidden sm:block">
           <h1 className="text-base md:text-xl font-bold text-white tracking-tight">CourseSphere</h1>
           <span className="text-[10px] text-[#52E88F] font-bold uppercase tracking-wider block -mt-1 opacity-80">V-Lab</span>
        </div>
      </div>

      <div className="hidden md:block flex-1 max-w-xl mx-8">
        {onSearch && (
            <SearchBar 
                placeholder="Buscar cursos..." 
                onSearch={onSearch}
            />
        )}
      </div>

      <div className={`flex items-center gap-2 md:gap-6 ${showMobileSearch ? 'invisible' : 'visible'}`}>
        
        <button 
            onClick={() => setShowMobileSearch(true)}
            className="md:hidden p-2 text-gray-300 hover:text-white"
        >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </button>

        {buttonLabel && (
          <Button onClick={onButtonClick} className="!text-[#3D4C4C] text-sm font-bold rounded-sm h-8 md:h-10 px-3 md:px-4 min-w-[32px] flex items-center justify-center">
            <span className="md:hidden text-lg leading-none transform translate-y-[-1px] ">+</span>
            <span className="hidden md:inline">{buttonLabel}</span>
          </Button>
        )}

        <div className="h-6 md:h-8 w-px bg-white/10 mx-1 md:mx-0"></div>

        <div className="relative" ref={notifRef}>
            <button 
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className={`relative p-1.5 md:p-2 transition-colors ${isNotifOpen ? 'text-white bg-white/10 rounded-full' : 'text-gray-300 hover:text-white'}`}
            >
                <svg width="20" height="20" className="md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                
                {notifications.length > 0 && (
                    <span className="absolute top-1 right-1 w-3 h-3 md:w-4 md:h-4 bg-red-500 text-white text-[8px] md:text-[9px] font-bold flex items-center justify-center rounded-full border-2 border-[#3D4C4C]">
                        {notifications.length}
                    </span>
                )}
            </button>

            {isNotifOpen && (
                <div className="absolute right-[-50px] md:right-0 top-full mt-2 w-72 md:w-80 bg-white rounded-sm shadow-2xl border border-gray-100 py-2 animate-fade-in-up z-50 overflow-hidden">
                    <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center bg-gray-50">
                        <span className="text-xs font-bold text-[#3D4C4C] uppercase">Avisos</span>
                        {notifications.length > 0 && (
                             <span className="text-[10px] bg-[#52E88F] text-[#3D4C4C] px-2 py-0.5 rounded-full font-bold">{notifications.length}</span>
                        )}
                    </div>
                    <div className="max-h-64 overflow-y-auto custom-scrollbar">
                        {loadingNotifs ? (
                            <p className="p-4 text-center text-xs text-gray-400">Carregando...</p>
                        ) : notifications.length === 0 ? (
                            <div className="p-6 text-center">
                                <p className="text-sm text-gray-400 font-medium">Sem novos avisos. ✨</p>
                            </div>
                        ) : (
                            notifications.map(course => (
                                <div key={course.id} className="px-4 py-3 border-b border-gray-50 flex justify-between items-start gap-3 hover:bg-gray-50">
                                    <div className="flex gap-3 items-start flex-1">
                                        <div className="mt-1.5 w-2 h-2 bg-[#52E88F] rounded-full flex-shrink-0"></div>
                                        <p className="text-xs text-gray-600 leading-snug">
                                            Você se tornou instrutor no curso <span className="font-bold text-[#3D4C4C]">{course.name}</span>.
                                        </p>
                                    </div>
                                    <button onClick={(e) => handleDismissNotification(e, course.id)} className="text-gray-400 hover:text-red-500 p-1">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>

        <div className="relative" ref={dropdownRef}>
            <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 hover:bg-white/5 p-1 pr-2 rounded-sm transition-colors border border-transparent hover:border-white/10"
            >
                <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#515E5E] border border-[#5B6767] flex items-center justify-center text-[#52E88F] font-bold text-xs md:text-sm shadow-sm ring-2 ring-[#3D4C4C]">
                    {user?.name?.charAt(0) || 'U'}
                </div>
                
                <div className="text-left hidden md:block">
                    <p className="text-sm font-bold text-gray-100 leading-none">{user?.name || 'Usuário'}</p>
                    <p className={`text-[10px] font-bold uppercase mt-1 ${userRole ? 'text-[#50E3C2]' : 'text-gray-400'}`}>
                        {userRole || 'Criador'}
                    </p>
                </div>
                <svg className={`hidden md:block w-4 h-4 text-gray-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>

            {isProfileOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-sm shadow-2xl py-2 animate-fade-in-up z-50">
                    <div className="px-4 py-3 border-b border-gray-50 mb-2">
                        <p className="text-xs text-[#3D4C4C] font-medium">Logado como</p>
                        <p className="text-sm font-bold text-[#3D4C4C] truncate">{user?.email}</p>
                    </div>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-50 font-bold flex items-center gap-2 cursor-pointer hover:bg-gray-200">
                         <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                        Sair da Conta
                    </button>
                </div>
            )}
        </div>

      </div>
    </header>
  );
};

TopBar.propTypes = {
  onSearch: PropTypes.func,
  buttonLabel: PropTypes.string,
  onButtonClick: PropTypes.func,
  userRole: PropTypes.string,
};

export default TopBar;