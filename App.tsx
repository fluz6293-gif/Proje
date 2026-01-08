
import React, { useState, useEffect } from 'react';
import { View, Language } from './types';
import HomeView from './views/HomeView';
import ChatView from './views/ChatView';
import LibraryView from './views/LibraryView';
import FlashcardView from './views/FlashcardView';
import ProfileView from './views/ProfileView';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<Language>('PT');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderView = () => {
    const commonProps = { language };
    
    switch (currentView) {
      case View.HOME: return <HomeView {...commonProps} />;
      case View.CHAT: return <ChatView {...commonProps} />;
      case View.LIBRARY: return <LibraryView {...commonProps} />;
      case View.ANKI: return <FlashcardView {...commonProps} />;
      case View.PROFILE: 
        return <ProfileView 
          {...commonProps}
          onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
          isDarkMode={isDarkMode} 
          onLanguageChange={setLanguage}
        />;
      default: return <HomeView {...commonProps} />;
    }
  };

  return (
    <div className="flex justify-center min-h-screen bg-slate-100 dark:bg-slate-950">
      <div className="relative flex h-screen w-full flex-col max-w-md bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden border-x border-slate-200 dark:border-slate-800">
        <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
          {renderView()}
        </main>
        <Navbar currentView={currentView} onViewChange={setCurrentView} language={language} />
      </div>
    </div>
  );
};

export default App;
