import React, { useState } from 'react';
import { X, Mail, Lock, Loader2, User as UserIcon, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'individual' | 'empresa'>('individual');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      if (isRegister) {
        const success = await register({
          name,
          email,
          type: role,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
          bio: role === 'empresa' ? 'Empresa registrada en Peguita' : 'Usuario registrado en Peguita',
          location: 'Chile',
        });
        if (success) onClose();
      } else {
        const success = await login(email, password);
        if (success) {
          onClose();
        } else {
          setError('Credenciales inválidas. Usa usuario@peguita.cl / 123456');
        }
      }
    } catch (err) {
      setError('Ocurrió un error al procesar tu solicitud.');
    } finally {
      setIsSubmitting(false);
    }
  };
  Aurora: React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '8px'; // Prevent layout shift from scrollbar disappearing
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay-custom p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-backdrop-custom"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass rounded-[2.5rem] border border-border modal-content modal-wrapper-custom"
        >
          {/* Decorative background */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-primary/10 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-secondary/10 blur-3xl rounded-full" />

          <div className="flex flex-col items-center text-center mb-8 sm:mb-10 relative">
            <h2 className="text-3xl sm:text-4xl font-bold font-outfit mb-2">
              {isRegister ? 'Crear Cuenta' : 'Bienvenido'}
            </h2>
            <p className="text-muted text-sm px-4 sm:px-6">
              {isRegister
                ? 'Únete a la comunidad de Peguita'
                : 'Ingresa para gestionar tus peguitas y conectar con la comunidad'}
            </p>

            <button
              onClick={onClose}
              className="p-2.5 bg-surface/50 hover:bg-surface rounded-full transition-all border border-border group z-20 modal-close-custom"
            >
              <X size={18} className="group-hover:rotate-90 transition-transform" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-6 sm:space-y-8 relative">
            {/* Role Switcher */}
            <div className="flex gap-4 p-1 rounded-2xl w-full max-w-[300px] mb-2">
              <button
                type="button"
                className={`flex-1 flex items-center justify-center gap-2 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm transition-all simple-button ${role === 'individual' ? 'text-primary font-bold scale-105' : 'text-muted hover:text-text-main font-medium'

                  }`}
                onClick={() => setRole('individual')}
              >
                <UserIcon size={14} className="sm:w-4 sm:h-4" />
                Persona
              </button>
              <button
                type="button"
                className={`flex-1 flex items-center justify-center gap-2 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm transition-all simple-button ${role === 'empresa' ? 'text-primary font-bold scale-105' : 'text-muted hover:text-text-main font-medium'
                  }`}
                onClick={() => setRole('empresa')}
              >
                <Building2 size={14} className="sm:w-4 sm:h-4" />
                Empresa
              </button>
            </div>

            <div className="space-y-4 w-full">
              {isRegister && (
                <div className="input-icon-wrapper group animate-fade-in">
                  <UserIcon
                    className="input-icon-left text-muted group-focus-within:text-primary transition-colors"
                    size={18}
                  />
                  <input
                    type="text"
                    placeholder="Nombre completo"
                    className="input input-with-icon w-full h-12 sm:h-14"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              )}

              <div className="input-icon-wrapper group">
                <Mail
                  className="input-icon-left text-muted group-focus-within:text-primary transition-colors"
                  size={18}
                />
                <input
                  type="email"
                  placeholder="Correo electrónico"
                  className="input input-with-icon w-full h-12 sm:h-14"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="input-icon-wrapper group">
                <Lock
                  className="input-icon-left text-muted group-focus-within:text-primary transition-colors"
                  size={18}
                />
                <input
                  type="password"
                  placeholder="Contraseña"
                  className="input input-with-icon w-full h-12 sm:h-14"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-secondary font-medium bg-secondary/10 p-3 sm:p-4 rounded-xl border border-secondary/20 w-full text-center">
                {error}
              </p>
            )}

            <div className="w-full pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary w-full h-12 sm:h-14 rounded-2xl text-base sm:text-lg flex items-center justify-center gap-3 active:scale-95 transition-transform"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={22} /> : <span>{isRegister ? 'Registrarme' : 'Entrar ahora'}</span>}
              </button>
            </div>

            <div className="flex flex-col items-center gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsRegister(!isRegister);
                  setError('');
                }}
                className="text-xs sm:text-sm text-primary font-bold hover:underline transition-all simple-button"
              >
                {isRegister ? '¿Ya tienes cuenta? Ingresa' : '¿No tienes cuenta? Regístrate'}
              </button>
              <div className="h-px w-10 bg-border" />
              <a href="#" className="text-xs sm:text-sm text-muted hover:text-primary transition-colors font-medium simple-button">
                ¿Olvidaste tu contraseña?
              </a>
            </div>
          </form>
        </motion.div>


      </div>
    </AnimatePresence>
  );
};

export default LoginModal;
