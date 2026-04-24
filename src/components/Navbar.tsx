import React, { useState } from 'react';
import { Briefcase, User, PlusCircle, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onNavigate: (page: 'home' | 'profile' | 'post-job') => void;
  currentPage: string;
  onLoginClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, onLoginClick }) => {
  const { user, logout } = useAuth();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <nav className="glass sticky top-0 z-50 py-4 navbar-main">
      <div className="container flex items-center justify-between">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <div className="bg-primary p-2 flex items-center justify-center logo-icon-box">
            <Briefcase className="text-white" size={24} />
          </div>
          <span className="text-2xl font-extrabold tracking-tight font-outfit">
            Peguita<span className="text-primary">.cl</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">

        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-1 pr-3 rounded-full hover:bg-surface transition-all border border-transparent hover:border-border"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full border border-primary/20"
                />
                <span className="text-sm font-semibold hidden sm:inline">{user.name.split(' ')[0]}</span>
                <ChevronDown size={14} className={`transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isUserMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsUserMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 glass rounded-2xl border border-border py-2 z-20 overflow-hidden animate-fade-in">
                    <button
                      onClick={() => {
                        onNavigate('profile');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      <User size={16} />
                      Mi Perfil
                    </button>
                    <div className="h-px bg-border my-1" />
                    <button
                      onClick={() => {
                        logout();
                        setIsUserMenuOpen(false);
                        onNavigate('home');
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-secondary hover:bg-secondary/10 transition-colors"
                    >
                      <LogOut size={16} />
                      Cerrar Sesión
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              className="btn btn-outline hidden sm:flex"
              onClick={onLoginClick}
            >
              <User size={18} />
              Ingresar
            </button>
          )}
          <button
            className="btn btn-primary"
            onClick={() => user ? onNavigate('post-job') : onLoginClick()}
          >
            <PlusCircle size={18} />
            <span className="hidden sm:inline">Publicar Peguita</span>
            <span className="sm:hidden">Publicar</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
