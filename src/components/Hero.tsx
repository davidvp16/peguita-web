import React from 'react';
import { Search, MapPin, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  search: string;
  commune: string;
  onFilterChange: (filters: any) => void;
}

const Hero: React.FC<HeroProps> = ({ search, commune, onFilterChange }) => {
  return (
    <section className="py-20 relative overflow-hidden hero-section">
      {/* Background blobs for premium feel */}
      <div className="blob blob-primary w-72 h-72 -left-4 top-0" />
      <div className="blob blob-secondary w-72 h-72 -right-4 bottom-0" />

      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8">
            <Sparkles size={14} />
            <span>Nuevas oportunidades cada hora</span>
          </div>

          <h1 className="text-4xl md:text-6xl mb-6 tracking-tight">
            Encuentra tu próxima <span className="text-primary">Peguita</span> <br />
            en minutos
          </h1>

          <p className="text-lg text-muted mb-10 max-w-2xl mx-auto">
            La plataforma líder en Chile para conectar personas que necesitan ayuda rápida
            con quienes están listos para trabajar. Filtrado por comuna, categoría y pago justo.
          </p>

          <div className="max-w-3xl mx-auto bg-surface/40 backdrop-blur-xl p-2 rounded-2xl flex flex-col md:flex-row gap-2">
            <div className="flex-1 input-icon-wrapper">
              <Search className="input-icon-left text-muted" size={20} />
              <input
                type="text"
                placeholder="¿Qué peguita buscas? (ej: Aseo, Paseo perros...)"
                className="input input-with-icon h-12 w-full"
                value={search}
                onChange={(e) => onFilterChange({ search: e.target.value })}
              />
            </div>
            <div className="hidden md:block w-px h-8 bg-border self-center" />
            <div className="flex-1 input-icon-wrapper">
              <MapPin className="input-icon-left text-muted" size={20} />
              <input
                type="text"
                placeholder="¿En qué comuna?"
                className="input input-with-icon h-12 w-full"
                value={commune}
                onChange={(e) => onFilterChange({ commune: e.target.value })}
              />
            </div>
            <button className="btn btn-primary h-12 px-8">
              Buscar Ahora
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
