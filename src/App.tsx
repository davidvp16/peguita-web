import { AuthProvider } from './context/AuthContext';
import { JobProvider } from './context/JobContext';
import Home from './pages/Home';
import Profile from './pages/Profile';
import PostJob from './pages/PostJob';
import JobDetails from './pages/JobDetails';
import Navbar from './components/Navbar';
import LoginModal from './components/LoginModal';
import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';


function AppContent() {
  const { user, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState<'home' | 'profile' | 'post-job' | 'job-details'>('home');
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Migration: Force logout if legacy ID is detected
  useEffect(() => {

    if (user && user.id && (user.id.startsWith('u') || !user.id.includes('-'))) {
      console.warn('Legacy session detected, forcing logout...');
      logout();
      alert('Tu sesión ha expirado por una actualización de seguridad. Por favor ingresa nuevamente.');
      setIsLoginOpen(true);
    }
  }, [user, logout]);

  const navigateToJob = (id: string) => {

    setSelectedJobId(id);
    setCurrentPage('job-details');
  };

  return (
    <div className="min-h-screen">
      <Navbar
        onNavigate={setCurrentPage}
        currentPage={currentPage}
        onLoginClick={() => setIsLoginOpen(true)}
      />
      <main>
        {currentPage === 'home' && <Home onJobClick={navigateToJob} />}
        {currentPage === 'profile' && <Profile onJobClick={navigateToJob} />}
        {currentPage === 'post-job' && <PostJob onBack={() => setCurrentPage('home')} />}
        {currentPage === 'job-details' && selectedJobId && (
          <JobDetails jobId={selectedJobId} onBack={() => setCurrentPage('home')} />
        )}
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-border mt-20 bg-surface">
        <div className="container text-center">
          <p className="text-muted text-sm">
            © 2026 Peguita.cl - Conectando el trabajo puntual en Chile.
          </p>
        </div>
      </footer>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <JobProvider>
        <AppContent />
      </JobProvider>
    </AuthProvider>
  );
}

export default App;
