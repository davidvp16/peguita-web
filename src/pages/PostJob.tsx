import React, { useState, useEffect } from 'react';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import { metadataService } from '../services/metadataService';
import { ArrowLeft, Briefcase, MapPin, Clock, DollarSign, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface PostJobProps {
  onBack: () => void;
}

const PostJob: React.FC<PostJobProps> = ({ onBack }) => {
  const { addJob } = useJobs();
  const { user } = useAuth();

  const [categories, setCategories] = useState<any[]>([]);
  const [periods, setPeriods] = useState<any[]>([]);
  const [regions, setRegions] = useState<any[]>([]);
  const [communes, setCommunes] = useState<any[]>([]);
  const [paymentRanges, setPaymentRanges] = useState<any[]>([]);
  const [isLoadingMetadata, setIsLoadingMetadata] = useState(true);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    categoryId: '',
    regionId: '',
    communeId: '',
    periodId: '',
    paymentRangeId: '',
    paymentValue: 0,
  });

  useEffect(() => {
    const fetchMetadata = async () => {
      setIsLoadingMetadata(true);
      try {
        const [cats, perds, regs, coms, ranges] = await Promise.all([
          metadataService.getCategories(),
          metadataService.getPeriods(),
          metadataService.getRegions(),
          metadataService.getCommunes(),
          metadataService.getPaymentRanges()
        ]);
        
        // Defensive checks to ensure we have arrays
        const safeCats = Array.isArray(cats) ? cats : [];
        const safePerds = Array.isArray(perds) ? perds : [];
        const safeRegs = Array.isArray(regs) ? regs : [];
        const safeComs = Array.isArray(coms) ? coms : [];
        const safeRanges = Array.isArray(ranges) ? ranges : [];

        setCategories(safeCats);
        setPeriods(safePerds);
        setRegions(safeRegs);
        setCommunes(safeComs);
        setPaymentRanges(safeRanges);

        // Set defaults only if all required data is present
        if (safeCats.length > 0 && safePerds.length > 0 && safeRegs.length > 0 && safeRanges.length > 0) {
          const firstRegion = safeRegs[0];
          if (firstRegion && firstRegion.id) {
            const firstCommunes = safeComs.filter((c: any) => c.region_id === firstRegion.id);
            
            setFormData(prev => ({
              ...prev,
              categoryId: safeCats[0].id || '',
              regionId: firstRegion.id || '',
              communeId: (firstCommunes.length > 0 ? firstCommunes[0].id : '') || '',
              periodId: safePerds[0].id || '',
              paymentRangeId: safeRanges[0].id || ''
            }));
          }
        }
      } catch (error) {
        console.error('Error fetching metadata in PostJob:', error);
      } finally {
        setIsLoadingMetadata(false);
      }
    };

    fetchMetadata();
  }, []);


  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isLoadingMetadata) {
    return (
      <div className="container py-20 text-center flex flex-col items-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        <p className="text-muted">Cargando opciones...</p>
      </div>
    );
  }

  const filteredCommunes = communes.filter(c => c.region_id === parseInt(formData.regionId as string));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);
    try {
      await addJob({
        title: formData.title,
        description: formData.description,
        category_id: parseInt(formData.categoryId as string),
        commune_id: parseInt(formData.communeId as string),
        period_id: parseInt(formData.periodId as string),
        payment_range_id: parseInt(formData.paymentRangeId as string),
        payment_value: formData.paymentValue,
        poster_id: user.id
      });

      setIsSuccess(true);
      setTimeout(() => {
        onBack();
      }, 2000);
    } catch (error) {
      console.error('Error creating job:', error);
      alert('Hubo un error al publicar la peguita. Por favor intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="container max-w-2xl py-20 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle size={40} />
        </motion.div>
        <h2 className="text-3xl font-bold mb-2">¡Peguita Publicada!</h2>
        <p className="text-muted">Tu oferta ya está disponible para toda la comunidad.</p>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="container max-w-6xl">
        <button
          onClick={onBack}
          className="flex items-center gap-2 simple-button px-4 mb-5"
        >
          <ArrowLeft size={20} />
          Volver
        </button>

        <div className="glass p-8 sm:p-16 rounded-[3rem] border border-border shadow-xl relative overflow-hidden mx-5">
          <div className="blob blob-primary w-64 h-64 -mr-16 -mt-16 right-0 top-0" />

          <div className="relative mb-10 text-center sm:text-left">
            <h1 className="text-4xl font-bold font-outfit mb-2">Publicar una Peguita</h1>
            <p className="text-muted">Describe lo que necesitas y encuentra ayuda rápidamente.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10 relative max-w-5xl mx-auto">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2 ml-1">Título de la Peguita</label>
                <div className="input-icon-wrapper group">
                  <Briefcase className="input-icon-left text-muted group-focus-within:text-primary transition-colors" size={18} />
                  <input
                    type="text"
                    required
                    placeholder="Ej: Pintar reja frontal, Pasear perro..."
                    className="input input-with-icon h-14"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 ml-1">Descripción Detallada</label>
                <textarea
                  required
                  placeholder="Explica qué hay que hacer, tiempo estimado, etc."
                  className="input min-h-[120px] py-4"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold mb-2 ml-1">Categoría</label>
                  <div className="input-icon-wrapper group">
                    <Briefcase className="input-icon-left text-muted" size={18} />
                    <select
                      className="input input-with-icon h-14"
                      value={formData.categoryId}
                      onChange={e => setFormData({ ...formData, categoryId: e.target.value })}
                    >
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 ml-1">Periodo / Modalidad</label>
                  <div className="input-icon-wrapper group">
                    <Clock className="input-icon-left text-muted" size={18} />
                    <select
                      className="input input-with-icon h-14"
                      value={formData.periodId}
                      onChange={e => setFormData({ ...formData, periodId: e.target.value })}
                    >
                      {periods.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold mb-2 ml-1">Región</label>
                  <div className="input-icon-wrapper group">
                    <MapPin className="input-icon-left text-muted" size={18} />
                    <select
                      className="input input-with-icon h-14"
                      value={formData.regionId}
                      onChange={e => {
                        const regionId = parseInt(e.target.value);
                        const firstCommune = communes.find(c => c.region_id === regionId);
                        setFormData({
                          ...formData,
                          regionId: e.target.value,
                          communeId: firstCommune ? firstCommune.id.toString() : ''
                        });
                      }}
                    >
                      {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 ml-1">Comuna</label>
                  <div className="input-icon-wrapper group">
                    <MapPin className="input-icon-left text-muted" size={18} />
                    <select
                      className="input input-with-icon h-14"
                      value={formData.communeId}
                      onChange={e => setFormData({ ...formData, communeId: e.target.value })}
                    >
                      {filteredCommunes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2 ml-1">Rango de Pago</label>
                  <div className="input-icon-wrapper group">
                    <DollarSign className="input-icon-left text-muted" size={18} />
                    <select
                      className="input input-with-icon h-14"
                      value={formData.paymentRangeId}
                      onChange={e => setFormData({ ...formData, paymentRangeId: e.target.value })}
                    >
                      {paymentRanges.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 ml-1">Valor Estimado ($ CLP)</label>
                  <div className="input-icon-wrapper group">
                    <DollarSign className="input-icon-left text-muted" size={18} />
                    <input
                      type="number"
                      required
                      placeholder="Ej: 25000"
                      className="input input-with-icon h-14"
                      value={formData.paymentValue || ''}
                      onChange={e => setFormData({ ...formData, paymentValue: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`btn btn-primary w-full py-5 rounded-2xl text-xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all shadow-xl ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? (
                <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-white"></div>
              ) : (
                <Send size={24} />
              )}
              {isSubmitting ? 'Publicando...' : 'Publicar Peguita Ahora'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostJob;

