
import React, { useState, useRef } from 'react';
import { Article, Language } from '../types';
import { getT } from '../services/translations';

interface LibraryViewProps {
  language: Language;
}

const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'La Boulangerie de Paris',
    description: 'Vocabulário essencial para comprar pão e doces na França com confiança.',
    content: ["..."],
    vocabulary: [{ word: "La Boulangerie", translation: "A Padaria" }],
    level: 'A1',
    duration: '2 min',
    category: 'Cotidiano',
    icon: 'bakery_dining',
    gradient: 'from-green-400 to-emerald-600'
  },
  {
    id: '2',
    title: 'Le Métro Parisien',
    description: 'Como navegar pelo sistema de metrô sem se perder nos corredores.',
    content: ["..."],
    vocabulary: [{ word: "Le ticket", translation: "O bilhete" }],
    level: 'B1',
    duration: '5 min',
    category: 'Transporte',
    icon: 'train',
    gradient: 'from-blue-400 to-primary'
  }
];

const LibraryView: React.FC<LibraryViewProps> = ({ language }) => {
  const t = getT(language).library;
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const filters = [
    { label: 'Todos', t: t.all },
    { label: 'A1', t: t.beginner },
    { label: 'A2', t: t.basic },
    { label: 'B1', t: t.inter }
  ];

  if (selectedArticle) {
    return (
      <div className="flex flex-col h-full bg-white dark:bg-background-dark animate-fade-in">
        <header className="sticky top-0 z-50 bg-white/90 dark:bg-background-dark/90 px-4 py-4 flex items-center gap-4 border-b">
          <button onClick={() => setSelectedArticle(null)} className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center"><span className="material-symbols-outlined">arrow_back</span></button>
          <div className="flex-1 truncate"><h2 className="font-bold text-sm">{selectedArticle.title}</h2></div>
        </header>
        <div className="p-6">
          <h3 className="text-xl font-black mb-6 flex items-center gap-2"><span className="material-symbols-outlined text-primary">translate</span> {t.vocab}</h3>
          <button onClick={() => setSelectedArticle(null)} className="w-full py-4 bg-primary text-white font-bold rounded-2xl">{t.done}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 border-b px-4 py-3">
        <h2 className="text-lg font-bold mb-3">{t.title}</h2>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {filters.map(filter => (
            <button key={filter.label} onClick={() => setActiveFilter(filter.label)} className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-bold ${activeFilter === filter.label ? 'bg-slate-800 text-white' : 'bg-white dark:bg-slate-800 border'}`}>
              {filter.label === 'Todos' ? filter.t : `${filter.label} ${filter.t}`}
            </button>
          ))}
        </div>
      </header>
      <main className="p-4 flex flex-col gap-4">
        <h3 className="text-sm font-bold uppercase tracking-wider">{t.articles} ({ARTICLES.length})</h3>
        {ARTICLES.map(article => (
          <div key={article.id} onClick={() => setSelectedArticle(article)} className="bg-white dark:bg-slate-800 p-3 rounded-2xl flex gap-3 items-center border">
            <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${article.gradient} flex-shrink-0 flex items-center justify-center text-white shadow-sm`}>
              <span className="material-symbols-outlined text-2xl">{article.icon}</span>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm">{article.title}</h4>
              <p className="text-[11px] opacity-75">{article.duration} • {t.read_time}</p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default LibraryView;
