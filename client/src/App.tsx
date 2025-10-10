import React from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './routes';

const AppContent: React.FC = () => {
  const location = useLocation();

  // Define routes where Header/Footer should NOT be shown
  const hideLayout = ['/login', '/register'].includes(location.pathname);

  return (
    <>
      {/* {!hideLayout && <Header />} */}
      {!hideLayout && <Navbar />}

      <main className={!hideLayout ? 'flex-grow container mx-auto p-4' : ''}>
        <AppRoutes />
      </main>

      {!hideLayout && <Footer />}
    </>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
