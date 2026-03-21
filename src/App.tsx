import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AuthForm } from './components/AuthForm';
import { Dashboard } from './components/Dashboard';
import { Navigation } from './components/Navigation';
import { Home } from './components/Home';
import { Services } from './components/Services';
import { About } from './components/About';
import { Loader2 } from 'lucide-react';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<'home' | 'services' | 'about' | 'auth'>('home');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (user) {
    return <Dashboard />;
  }

  const handleShowAuth = () => {
    setCurrentPage('auth');
  };

  if (currentPage === 'auth') {
    return (
      <div className="h-full overflow-y-auto">
        <AuthForm />
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      <Navigation
        currentPage={currentPage}
        onNavigate={(page) => setCurrentPage(page as any)}
        onShowAuth={handleShowAuth}
      />
      {currentPage === 'home' && <Home onShowAuth={handleShowAuth} />}
      {currentPage === 'services' && <Services onShowAuth={handleShowAuth} />}
      {currentPage === 'about' && <About onShowAuth={handleShowAuth} />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
