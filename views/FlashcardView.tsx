
import React, { useState } from 'react';
import { Language } from '../types';
import { getT } from '../services/translations';

interface FlashcardViewProps {
  language: Language;
}

const INITIAL_CARDS = [
  { id: '1', front: "L'orage", back: "A tempestade", example: "L'orage a causé beaucoup de dégâts hier soir." }
];

const FlashcardView: React.FC<FlashcardViewProps> = ({ language }) => {
  const t = getT(language).anki;
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 border-b px-4 py-3">
        <h2 className="text-lg font-bold mb-3">{t.title}</h2>
        <div className="flex gap-2">
          <div className="flex-1 bg-white dark:bg-slate-800 p-2.5 rounded-2xl border flex flex-col items-center">
            <span className="text-[8px] font-bold opacity-50 uppercase">{t.to_review}</span>
            <span className="text-lg font-extrabold text-primary">3</span>
          </div>
          <div className="flex-1 bg-white dark:bg-slate-800 p-2.5 rounded-2xl border flex flex-col items-center">
            <span className="text-[8px] font-bold opacity-50 uppercase">{t.accuracy}</span>
            <span className="text-lg font-extrabold text-gold">92%</span>
          </div>
        </div>
      </header>
      <main className="flex-1 flex flex-col p-4 gap-6 items-center justify-center">
        <div onClick={() => setIsFlipped(!isFlipped)} className="relative w-full aspect-[4/5] perspective-1000 cursor-pointer">
          <div className={`absolute inset-0 transition-all duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
            <div className="absolute inset-0 bg-white dark:bg-slate-800 rounded-3xl border-2 flex flex-col items-center justify-center gap-6 backface-hidden">
              <span className="text-[10px] font-bold uppercase opacity-40">{t.french}</span>
              <h3 className="text-3xl font-bold">{INITIAL_CARDS[0].front}</h3>
              <p className="text-[10px] uppercase opacity-30 animate-pulse">{t.touch}</p>
            </div>
            <div className="absolute inset-0 bg-indigo-50 dark:bg-slate-800 rounded-3xl border-2 flex flex-col items-center justify-center gap-4 rotate-y-180 backface-hidden">
              <span className="text-[10px] font-bold uppercase text-indigo-400">{t.portuguese}</span>
              <h3 className="text-2xl font-bold">{INITIAL_CARDS[0].back}</h3>
            </div>
          </div>
        </div>
        <div className={`w-full flex gap-3 transition-opacity ${isFlipped ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
          <button className="flex-1 h-14 bg-white dark:bg-slate-800 border-b-4 rounded-2xl flex flex-col items-center justify-center text-danger font-bold">
            <span className="text-xs">{t.hard}</span>
          </button>
          <button className="flex-1 h-14 bg-white dark:bg-slate-800 border-b-4 rounded-2xl flex flex-col items-center justify-center text-secondary font-bold">
            <span className="text-xs">{t.easy}</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default FlashcardView;
