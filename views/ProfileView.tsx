
import React from 'react';
import { Language } from '../types';
import { getT } from '../services/translations';

interface ProfileViewProps {
  onToggleDarkMode: () => void;
  isDarkMode: boolean;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onToggleDarkMode, isDarkMode, language, onLanguageChange }) => {
  const t = getT(language).profile;

  const languages: { code: Language; name: string; color: string }[] = [
    { code: 'PT', name: 'Português (Brasil)', color: 'bg-green-500' },
    { code: 'EN', name: 'English', color: 'bg-blue-500' },
    { code: 'FR', name: 'Français', color: 'bg-indigo-500' },
  ];

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-4 py-4">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white text-center">{t.title}</h2>
      </header>

      <main className="p-4 flex flex-col gap-6 pb-24 max-w-full">
        <section>
          <h3 className="text-[10px] font-bold text-slate-500 uppercase ml-2 mb-3 tracking-widest">{t.display_lang}</h3>
          <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-card border border-slate-200 dark:border-slate-700">
            {languages.map(lang => (
              <button 
                key={lang.code}
                onClick={() => onLanguageChange(lang.code)}
                className={`w-full flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all ${language === lang.code ? 'bg-primary/5' : ''}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-7 h-5 rounded ${lang.color} flex-shrink-0 flex items-center justify-center text-white text-[9px] font-bold shadow-sm`}>{lang.code}</div>
                  <span className={`text-sm sm:text-base truncate transition-all ${language === lang.code ? 'font-bold text-primary scale-105' : 'font-medium text-slate-700 dark:text-slate-200'}`}>{lang.name}</span>
                </div>
                {language === lang.code ? (
                  <div className="w-5 h-5 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white animate-bounce-in">
                    <span className="material-symbols-outlined text-[14px] font-bold">check</span>
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-slate-200 dark:border-slate-600 flex-shrink-0"></div>
                )}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-bold text-slate-500 uppercase ml-2 mb-3 tracking-widest">{t.preferences}</h3>
          <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-card border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">notifications</span>
                </div>
                <span className="font-medium text-slate-700 dark:text-slate-200">{t.notifications}</span>
              </div>
              <button className="w-12 h-7 rounded-full relative bg-secondary shadow-inner">
                <div className="absolute top-1 right-1 w-5 h-5 bg-white rounded-full shadow-md"></div>
              </button>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">dark_mode</span>
                </div>
                <span className="font-medium text-slate-700 dark:text-slate-200">{t.dark_mode}</span>
              </div>
              <button 
                onClick={onToggleDarkMode}
                className={`w-12 h-7 rounded-full relative shadow-inner transition-all duration-300 ${isDarkMode ? 'bg-secondary' : 'bg-slate-200 dark:bg-slate-600'}`}
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300 ${isDarkMode ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        </section>

        <section>
          <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-card border border-slate-200 dark:border-slate-700">
            <button className="w-full flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">person</span>
                <span className="font-medium">{t.edit}</span>
              </div>
            </button>
            <button className="w-full flex items-center justify-center p-4 hover:bg-red-50 transition font-bold text-danger">
              {t.logout}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProfileView;
