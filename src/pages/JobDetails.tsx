import React from 'react';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import {
  ArrowLeft, MapPin, Calendar, Clock, Briefcase,
  User as UserIcon, CheckCircle
} from 'lucide-react';

interface JobDetailsProps {
  jobId: string;
  onBack: () => void;
}

const JobDetails: React.FC<JobDetailsProps> = ({ jobId, onBack }) => {
  const { jobs, takeJob } = useJobs();
  const { user } = useAuth();

  const job = jobs.find(j => j.id === jobId);

  if (!job) {
    return (
      <div className="container py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Peguita no encontrada</h2>
        <button onClick={onBack} className="btn btn-primary">Volver al inicio</button>
      </div>
    );
  }

  const isOwner = user?.id === job.posterId;
  const isTaker = user?.id === job.takerId;
  const isAvailable = job.status === 'open';

  const handleTakeJob = () => {
    if (!user) {
      alert('Debes iniciar sesión para tomar esta peguita');
      return;
    }
    takeJob(job.id, user.id);
  };


  return (
    <div className="py-12 animate-fade-in">
      <div className="container max-w-6xl">
        <button
          onClick={onBack}
          className="flex items-center gap-2 simple-button px-4 mb-8"
        >
          <ArrowLeft size={20} />
          Volver
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="profile-card">
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="badge badge-indigo">{job.category}</span>
                  <span className={`badge ${job.status === 'open' ? 'bg-secondary/10 text-secondary' :
                    job.status === 'taken' ? 'bg-accent/10 text-accent' :
                      'bg-muted/10 text-muted'
                    }`}>
                    {job.status === 'open' ? 'Disponible' :
                      job.status === 'taken' ? 'En Progreso' : 'Completada'}
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl font-bold font-outfit mb-4">{job.title}</h1>

                <div className="flex flex-col">
                  <div className="text-4xl font-bold text-primary font-outfit">
                    ${job.paymentValue.toLocaleString('es-CL')}
                  </div>
                  <div className="text-xs text-muted font-bold uppercase tracking-wider">{job.period}</div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <Briefcase size={20} className="text-primary" />
                    Descripción
                  </h3>
                  <p className="text-muted leading-relaxed whitespace-pre-wrap">
                    {job.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-border">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-primary mt-1" size={20} />
                    <div>
                      <div className="text-sm font-bold">Ubicación</div>
                      <div className="text-sm text-muted">{job.commune}, {job.city}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="text-primary mt-1" size={20} />
                    <div>
                      <div className="text-sm font-bold">Publicado</div>
                      <div className="text-sm text-muted">{new Date(job.postedAt).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Actions & Poster */}
          <div className="space-y-6">
            {/* Actions Card */}
            <div className="profile-card">
              <h3 className="text-lg font-bold mb-4">Gestión de Peguita</h3>

              {isAvailable ? (
                <div className="space-y-4">
                  <p className="text-sm text-muted">¿Te interesa esta peguita? Únete ahora y comienza a trabajar.</p>
                  <button
                    onClick={handleTakeJob}
                    disabled={isOwner}
                    className="btn btn-primary w-full py-4 text-base"
                  >
                    {isOwner ? 'Es tu publicación' : 'Tomar Peguita'}
                  </button>
                  {isOwner && (
                    <p className="text-[10px] text-muted text-center italic">No puedes tomar tus propias publicaciones.</p>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-2xl border border-accent/10">
                    <Clock size={20} className="text-accent" />

                    <div>
                      <div className="text-sm font-bold">Estado: {job.status !== 'taken' ? 'En Progreso' : 'Disponible'}</div>
                      <div className="text-xs text-muted">Solicitada el {new Date().toLocaleDateString()}</div>
                    </div>
                  </div>

                  {isTaker && job.status !== 'taken' && (
                    <button
                      className="btn btn-secondary w-full py-4 text-base"
                    >
                      Marcar como Completada
                    </button>
                  )}

                  {isOwner && job.status === 'taken' && (
                    <div className="p-4 bg-muted/10 rounded-2xl text-center">
                      <p className="text-sm text-muted mb-3 italic">Esperando que el trabajador complete la tarea.</p>
                      <button disabled className="btn btn-ghost w-full text-xs">Administrar Taker</button>
                    </div>
                  )}

                  {job.status === 'completed' && (
                    <div className="flex items-center justify-center gap-2 p-4 bg-secondary/10 text-secondary rounded-2xl font-bold">
                      <CheckCircle size={20} />
                      ¡Peguita Finalizada!
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Poster Card */}
            <div className="profile-card">
              <h3 className="text-sm font-bold text-muted uppercase tracking-wider mb-4">Publicado por</h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20 overflow-hidden">
                  <UserIcon size={24} />
                </div>
                <div>
                  <div className="font-bold">{job.posterName}</div>
                  <div className="flex items-center gap-1 text-xs text-muted">
                    <CheckCircle size={10} className="text-secondary" />
                    Usuario Verificado
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
