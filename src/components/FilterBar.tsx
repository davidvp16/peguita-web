import React, { useState, useEffect } from 'react';
import { Filter, ChevronDown } from 'lucide-react';
import { metadataService } from '../services/metadataService';

interface FilterBarProps {
  onFilterChange: (filters: any) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ onFilterChange }) => {
  const [categories, setCategories] = useState<any[]>([]);
  const [communes, setCommunes] = useState<any[]>([]);
  const [periods, setPeriods] = useState<any[]>([]);
  const [paymentRanges, setPaymentRanges] = useState<any[]>([]);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [cats, coms, perds, ranges] = await Promise.all([
          metadataService.getCategories(),
          metadataService.getCommunes(),
          metadataService.getPeriods(),
          metadataService.getPaymentRanges()
        ]);
        setCategories(cats);
        setCommunes(coms);
        setPeriods(perds);
        setPaymentRanges(ranges);
      } catch (error) {
        console.error('Error fetching metadata for filter bar:', error);
      }
    };
    fetchMetadata();
  }, []);

  return (
    <div className="bg-background p-4 rounded-2xl mt-8 filter-bar-sticky">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 text-primary font-semibold mr-4">
          <Filter size={18} />
          <span>Filtros:</span>
        </div>

        <div className="flex-1 flex flex-wrap gap-4">
          {/* Category Filter */}
          <div className="select-wrapper">
            <select
              className="input select-custom bg-surface border-border hover:border-primary transition-colors cursor-pointer"
              onChange={(e) => onFilterChange({ category: e.target.value })}
            >
              <option value="">Todas las Categorías</option>
              {categories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
            </select>
            <ChevronDown className="select-chevron" size={16} />
          </div>

          {/* Commune Filter */}
          <div className="select-wrapper">
            <select
              className="input select-custom bg-surface border-border hover:border-primary transition-colors cursor-pointer"
              onChange={(e) => onFilterChange({ commune: e.target.value })}
            >
              <option value="">Todas las Comunas</option>
              {communes.map(com => <option key={com.id} value={com.name}>{com.name}</option>)}
            </select>
            <ChevronDown className="select-chevron" size={16} />
          </div>

          {/* Period Filter */}
          <div className="select-wrapper">
            <select
              className="input select-custom bg-surface border-border hover:border-primary transition-colors cursor-pointer"
              onChange={(e) => onFilterChange({ period: e.target.value })}
            >
              <option value="">Cualquier Periodo</option>
              {periods.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
            </select>
            <ChevronDown className="select-chevron" size={16} />
          </div>

          {/* Payment Filter */}
          <div className="select-wrapper">
            <select
              className="input select-custom bg-surface border-border hover:border-primary transition-colors cursor-pointer"
              onChange={(e) => onFilterChange({ paymentRange: e.target.value })}
            >
              <option value="">Cualquier Pago</option>
              {paymentRanges.map(r => <option key={r.id} value={r.label}>{r.label}</option>)}
            </select>
            <ChevronDown className="select-chevron" size={16} />
          </div>
        </div>

        <button
          className="simple-button"
          onClick={() => onFilterChange({ reset: true })}
        >
          Limpiar Filtros
        </button>
      </div>
    </div>
  );
};

export default FilterBar;

