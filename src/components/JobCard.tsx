import React from 'react';
import { MapPin, Clock, DollarSign, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Job } from '../data';

interface JobCardProps {
  job: Job;
  onClick?: () => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onClick }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="surface p-6 rounded-2xl border border-border flex flex-col h-full transition-all cursor-pointer"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="badge badge-indigo">
          {job.category}
        </span>
        <span className="text-xs text-muted font-medium">
          {new Date(job.postedAt).toLocaleDateString('es-CL')}
        </span>
      </div>

      <h3 className="text-xl font-bold mb-2">
        {job.title}
      </h3>
      
      <p className="text-sm text-muted mb-6 flex-1 line-clamp-2">
        {job.description}
      </p>

      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-2 text-sm text-muted">
          <MapPin size={16} className="text-primary" />
          <span>{job.commune}, {job.city}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <Clock size={16} className="text-primary" />
          <span>{job.period}</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-semibold text-text-main">
          <DollarSign size={16} className="text-primary" />
          <span>{job.paymentRange} ({job.paymentValue.toLocaleString('es-CL')} CLP)</span>
        </div>
      </div>

      <div className="pt-4 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="avatar-placeholder w-8 h-8 text-xs">
            {job.posterName[0]}
          </div>
          <span className="text-xs font-medium">{job.posterName}</span>
        </div>
        <button className="btn btn-primary px-4 py-2 text-sm">
          Postular
          <ExternalLink size={14} />
        </button>
      </div>
    </motion.div>
  );
};

export default JobCard;
