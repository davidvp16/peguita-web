import React from 'react';
import type { Job } from '../data';
import JobCard from './JobCard';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Info } from 'lucide-react';

interface JobFeedProps {
  jobs: Job[];
  onJobClick: (id: string) => void;
}

const JobFeed: React.FC<JobFeedProps> = ({ jobs, onJobClick }) => {
  return (
    <div className="py-12">
      <div className="container">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <LayoutGrid className="text-primary" size={24} />
            <h2 className="text-2xl font-bold">Peguitas Disponibles</h2>
          </div>
          <p className="text-sm text-muted">
            Mostrando <span className="font-bold text-text-main">{jobs.length}</span> resultados
          </p>
        </div>

        {jobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode='popLayout'>
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} onClick={() => onJobClick(job.id)} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 glass rounded-2xl border border-dashed border-border"
          >
            <Info className="mx-auto text-muted mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">No se encontraron Peguitas</h3>
            <p className="text-muted">Intenta ajustar los filtros para encontrar más opciones.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default JobFeed;
