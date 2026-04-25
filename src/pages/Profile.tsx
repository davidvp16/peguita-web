import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { Mail, MapPin, Calendar, Briefcase, LogOut, ChevronRight, CheckCircle, Clock, DollarSign, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProfileProps {
  onJobClick: (id: string) => void;
}

const Profile: React.FC<ProfileProps> = ({ onJobClick }) => {
  const { user, logout } = useAuth();
  const { jobs } = useJobs();
  const [activeTab, setActiveTab] = useState<'posted' | 'taken'>('posted');

  if (!user) {
    return (
      <div className="container py-20 text-center">
        <div className="max-w-md mx-auto glass p-10 rounded-3xl border border-border">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <User size={32} className="text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-2 font-outfit">Mi Perfil</h2>
          <p className="text-muted mb-6">Por favor inicia sesión para ver tu actividad.</p>
        </div>
      </div>
    );
  }

  // Safe data parsing
  const userAvatar = user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'Usuario')}&background=0A66C2&color=fff`;
  const postedJobs = Array.isArray(jobs) ? jobs.filter(j => j.posterId === user.id) : [];
  const takenJobs = Array.isArray(jobs) ? jobs.filter(j => j.takerId === user.id) : [];
  
  const parseAmount = (val: any) => {
    if (typeof val === 'number') return val;
    const parsed = parseFloat(val);
    return isNaN(parsed) ? 0 : parsed;
  };

  const safeEarnings = takenJobs.reduce((sum, job) => sum + parseAmount(job.paymentValue), 0);

  const formatDate = (dateStr: any) => {
    if (!dateStr) return 'Reciente';
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return 'Reciente';
      return d.toLocaleDateString('es-CL', { month: 'short', year: 'numeric' });
    } catch (e) {
      return 'Reciente';
    }
  };

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - User Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="profile-card glass text-center p-8 rounded-[2rem]">
              <div className="relative inline-block mb-6 mt-4">
                <img 
                  src={userAvatar} 
                  alt={user.name || 'Usuario'} 
                  className="profile-avatar border-primary/20 mx-auto shadow-xl"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=User&background=0A66C2&color=fff`;
                  }}
                />
              </div>
              
              <h2 className="text-2xl font-bold mb-1 font-outfit text-main">{user.name || 'Usuario'}</h2>
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className={`badge ${user.type === 'empresa' ? 'badge-empresa' : 'badge-individual'}`}>
                  {user.type === 'empresa' ? 'Empresa' : 'Individual'}
                </span>
              </div>
              
              <p className="text-sm text-muted mb-8 px-2 leading-relaxed">
                {user.bio || '¡Hola! Estoy usando Peguita.cl.'}
              </p>

              <div className="space-y-4 pt-8 border-t border-border/50 text-left">
                <div className="flex items-center gap-3 text-sm text-main">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail size={14} className="text-primary" />
                  </div>
                  <span className="truncate">{user.email || 'No disponible'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-main">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin size={14} className="text-primary" />
                  </div>
                  <span>{user.location || 'Chile'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-main">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Calendar size={14} className="text-primary" />
                  </div>
                  <span>Unido {formatDate(user.joinedAt)}</span>
                </div>
              </div>

              <button 
                onClick={logout}
                className="btn btn-ghost w-full py-3 text-secondary hover:bg-secondary/10 font-outfit mt-8 border border-secondary/10 rounded-xl"
              >
                <LogOut size={16} />
                Cerrar Sesión
              </button>
            </div>
          </div>

          {/* Right Column - Activity & Jobs */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                <div className="stat-card">
                  <div className="flex items-center gap-3 mb-2">
                    <Briefcase className="text-primary" size={20} />
                    <span className="text-sm text-muted font-medium">Publicadas</span>
                  </div>
                  <div className="text-3xl font-bold font-outfit">{postedJobs.length}</div>
                </div>
                <div className="stat-card">
                  <div className="flex items-center gap-3 mb-2">
                    <CheckCircle className="text-secondary" size={20} />
                    <span className="text-sm text-muted font-medium">Completadas</span>
                  </div>
                  <div className="text-3xl font-bold font-outfit">0</div>
                </div>
                <div className="stat-card">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="text-accent" size={20} />
                    <span className="text-sm text-muted font-medium">En Progreso</span>
                  </div>
                  <div className="text-3xl font-bold font-outfit">{takenJobs.length}</div>
                </div>
                <div className="stat-card border-secondary/30">
                  <div className="flex items-center gap-3 mb-2">
                    <DollarSign className="text-secondary" size={20} />
                    <span className="text-sm text-muted font-medium">Ganancias</span>
                  </div>
                  <div className="text-2xl font-bold font-outfit text-secondary">${safeEarnings.toLocaleString('es-CL')}</div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex mb-8">
                <div className="tab-nav">
                  <button
                    onClick={() => setActiveTab('posted')}
                    className={`tab-btn ${activeTab === 'posted' ? 'active' : ''}`}
                  >
                    Mis Publicaciones ({postedJobs.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('taken')}
                    className={`tab-btn ${activeTab === 'taken' ? 'active' : ''}`}
                  >
                    Peguitas Tomadas ({takenJobs.length})
                  </button>
                </div>
              </div>

              {/* Job Lists */}
              <div className="space-y-4">
                {(activeTab === 'posted' ? postedJobs : takenJobs).length > 0 ? (
                  (activeTab === 'posted' ? postedJobs : takenJobs).map((job) => (
                    <div 
                      key={job.id} 
                      onClick={() => onJobClick(job.id)}
                      className="glass p-6 rounded-2xl transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:border-primary/40 group"
                    >
                      <div className="space-y-1">
                        <h4 className="text-lg font-bold hover:text-primary transition-colors font-outfit text-main">{job.title}</h4>
                        <div className="flex items-center gap-4 text-xs text-muted">
                          <span className="flex items-center gap-1"><MapPin size={12} /> {job.commune || 'Ubicación'}</span>
                          <span className="flex items-center gap-1"><Calendar size={12} /> {job.postedAt ? new Date(job.postedAt).toLocaleDateString('es-CL') : 'Reciente'}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm font-bold text-primary">
                            ${parseAmount(job.paymentValue).toLocaleString('es-CL')}
                          </div>
                          <div className="text-[10px] text-muted uppercase tracking-wider font-bold">{job.period || 'Puntual'}</div>
                        </div>
                        <ChevronRight size={18} className="text-muted" />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 bg-surface/50 rounded-3xl border border-dashed border-border">
                    <p className="text-muted">No tienes {activeTab === 'posted' ? 'publicaciones' : 'peguitas tomadas'} aún.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};





export default Profile;
