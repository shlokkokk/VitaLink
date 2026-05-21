import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { TranslationProvider } from './context/TranslationContext';
import Navigation from './components/Navigation';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Medications from './pages/Medications';
import AIChat from './pages/AIChat';
import HealthLog from './pages/HealthLog';
import Caregiver from './pages/Caregiver';
import WeeklySummary from './pages/WeeklySummary';
import MentalHealth from './pages/MentalHealth';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('landing');

  // Render correct page view
  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <Landing setCurrentPage={setCurrentPage} />;
      case 'dashboard':
        return <Dashboard setCurrentPage={setCurrentPage} />;
      case 'medications':
        return <Medications />;
      case 'chat':
        return <AIChat />;
      case 'logs':
        return <HealthLog />;
      case 'caregiver':
        return <Caregiver />;
      case 'summary':
        return <WeeklySummary />;
      case 'wellness':
        return <MentalHealth />;
      default:
        return <Landing setCurrentPage={setCurrentPage} />;
    }
  };

  // Do not show the navigation sidebar/nav bar on the landing page
  if (currentPage === 'landing') {
    return <>{renderPage()}</>;
  }

  return (
    <div className="app-container">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div style={{ flex: 1, width: '100%' }}>
        {renderPage()}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <TranslationProvider>
        <AppContent />
      </TranslationProvider>
    </AppProvider>
  );
}
