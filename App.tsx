
import React, { useState, useEffect } from 'react';
import { Home } from './views/Home';
import { RequestService } from './views/RequestService';
import { BrowseServices } from './views/BrowseServices';
import { RegisterProvider } from './views/RegisterProvider';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

type View = 'home' | 'request' | 'browse' | 'register';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [userRole, setUserRole] = useState<'customer' | 'provider'>('customer');

  const navigateTo = (view: View) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onNavigate={navigateTo} />;
      case 'request':
        return <RequestService onBack={() => navigateTo('home')} />;
      case 'browse':
        return <BrowseServices onBack={() => navigateTo('home')} />;
      case 'register':
        return <RegisterProvider onBack={() => navigateTo('home')} />;
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
      <Header 
        onNavigate={navigateTo} 
        currentView={currentView}
        onToggleRole={(role) => setUserRole(role)}
        role={userRole}
      />
      <main className="flex-grow container mx-auto px-4 py-6 md:py-10 max-w-4xl">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
