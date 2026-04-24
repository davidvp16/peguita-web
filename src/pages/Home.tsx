import { useState, useMemo } from 'react';
import Hero from '../components/Hero';
import FilterBar from '../components/FilterBar';
import JobFeed from '../components/JobFeed';
import { useJobs } from '../context/JobContext';

interface HomeProps {
  onJobClick: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ onJobClick }) => {
  const { jobs } = useJobs();
  const [filters, setFilters] = useState({
    search: '',
    commune: '',
    category: '',
    period: '',
    paymentRange: ''
  });

  const handleFilterChange = (newFilters: any) => {
    if (newFilters.reset) {
      setFilters({
        search: '',
        commune: '',
        category: '',
        period: '',
        paymentRange: ''
      });
    } else {
      setFilters(prev => ({ ...prev, ...newFilters }));
    }
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesStatus = job.status === 'open';
      const matchesSearch = job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.description.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCommune = !filters.commune || job.commune === filters.commune;
      const matchesCategory = !filters.category || job.category === filters.category;
      const matchesPeriod = !filters.period || job.period === filters.period;
      const matchesPayment = !filters.paymentRange || job.paymentRange === filters.paymentRange;

      return matchesStatus && matchesSearch && matchesCommune && matchesCategory && matchesPeriod && matchesPayment;
    });
  }, [filters, jobs]);


  return (
    <>
      <Hero
        search={filters.search}
        commune={filters.commune}
        onFilterChange={handleFilterChange}
      />
      <div className="container mt-8">
        <FilterBar onFilterChange={handleFilterChange} />
        <JobFeed jobs={filteredJobs} onJobClick={onJobClick} />
      </div>
    </>
  );
};

export default Home;
