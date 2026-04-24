import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { Mail, MapPin, Calendar, Briefcase, LogOut, ChevronRight, CheckCircle, Clock, DollarSign } from 'lucide-react';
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
        <h2 className="text-2xl font-bold mb-4">Por favor inicia sesión para ver tu perfil</h2>
      </div>
    );
  }

  const postedJobs = jobs.filter(j => j.posterId === user.id);
  const takenJobs = jobs.filter(j => j.takerId === user.id);
  const totalEarnings = takenJobs.reduce((sum, job) => sum + job.paymentValue, 0);

  return (
    <div className="py-12">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - User Info */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="profile-card text-center sticky top-24"
            >
              <div className="relative inline-block mb-6 mt-6">
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-primary/20 object-cover"
                />
              </div>
              
              <h2 className="text-2xl font-bold mb-1 font-outfit">{user.name}</h2>
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className={`badge ${user.type === 'empresa' ? 'badge-empresa' : 'badge-individual'}`}>
                  {user.type === 'empresa' ? 'Empresa' : 'Individual'}
                </span>
              </div>
              
              <p className="text-sm text-muted mb-6 px-2">
                {user.bio}
              </p>

              <div className="space-y-4 pt-6 border-t border-border text-left">
                <div className="flex items-center gap-3 text-sm text-muted">
                  <Mail size={16} className="text-primary" />
                  <span className="truncate">{user.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <MapPin size={16} className="text-primary" />
                  <span>{user.location || 'Chile'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <Calendar size={16} className="text-primary" />
                  <span>Unido {new Date(user.joinedAt).toLocaleDateString('es-CL', { month: 'short', year: 'numeric' })}</span>
                </div>
              </div>

              <button 
                onClick={logout}
                className="btn btn-ghost w-full py-3 text-secondary hover:bg-secondary/10 font-outfit mt-6"
              >
                <LogOut size={16} />
                Cerrar Sesión
              </button>
            </motion.div>
          </div>

          {/* Right Column - Activity & Jobs */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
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
                  <div className="text-2xl font-bold font-outfit text-secondary">${totalEarnings.toLocaleString('es-CL')}</div>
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
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  {(activeTab === 'posted' ? postedJobs : takenJobs).length > 0 ? (
                    (activeTab === 'posted' ? postedJobs : takenJobs).map((job) => (
                      <div 
                        key={job.id} 
                        onClick={() => onJobClick(job.id)}
                        className="glass p-6 rounded-2xl border border-border hover:border-primary/30 transition-all group flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                      >
                        <div className="space-y-1">
                          <h4 className="text-lg font-bold group-hover:text-primary transition-colors">{job.title}</h4>
                          <div className="flex items-center gap-4 text-xs text-muted">
                            <span className="flex items-center gap-1"><MapPin size={12} /> {job.commune}</span>
                            <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(job.postedAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-sm font-bold text-primary">${job.paymentValue.toLocaleString('es-CL')}</div>
                            <div className="text-[10px] text-muted uppercase tracking-wider font-bold">{job.period}</div>
                          </div>
                          <ChevronRight size={18} className="text-muted group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-16 glass rounded-3xl border border-dashed border-border">
                      <p className="text-muted">No tienes {activeTab === 'posted' ? 'publicaciones' : 'peguitas tomadas'} aún.</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
