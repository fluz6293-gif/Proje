
import React from 'react';
import { View, Language } from '../types';
import { getT } from '../services/translations';

interface NavbarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  language: Language;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onViewChange, language }) => {
  const t = getT(language).nav;
  
  const navItems = [
    { view: View.HOME, icon: 'home', label: t.home },
    { view: View.CHAT, icon: 'smart_toy', label: t.chat },
    { view: View.LIBRARY, icon: 'article', label: t.library },
    { view: View.ANKI, icon: 'style', label: t.anki },
    { view: View.PROFILE, icon: 'person', label: t.profile },
  ];

  return (
    <nav className="fixed bottom-0 z-50 w-full max-w-[calc(28rem-2px)] bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 shadow-[0_-10px_25px_-5px_rgba(0,0,0,0.1)] transition-colors duration-300">
      <div className="flex justify-around items-center h-16 px-1 sm:px-2">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => onViewChange(item.view)}
            className="flex flex-col items-center gap-1 flex-1 min-w-0 group transition-all"
          >
            <div className={`px-3 py-1.5 sm:px-4 rounded-full transition-all duration-300 ${
              currentView === item.view 
                ? 'bg-primary/10 text-primary scale-110' 
                : 'text-slate-400 group-hover:bg-slate-100 dark:group-hover:bg-slate-800'
            }`}>
              <span className={`material-symbols-outlined text-2xl ${currentView === item.view ? 'fill-1' : ''}`}>
                {item.icon}
              </span>
            </div>
            <span className={`text-[10px] font-medium truncate w-full text-center px-1 transition-colors duration-300 ${
              currentView === item.view ? 'text-primary font-bold' : 'text-slate-400'
            }`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
