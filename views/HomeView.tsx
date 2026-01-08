
import React, { useState, useMemo } from 'react';
import { Language } from '../types';
import { getT } from '../services/translations';

interface HomeViewProps {
  language: Language;
}

interface Lesson {
  id: string;
  title: string;
  icon: string;
  type: 'lesson' | 'quiz' | 'boss' | 'grammar';
  isLocked: boolean;
  isCompleted: boolean;
}

interface Unit {
  id: string;
  number: number;
  title: string;
  description: string;
  lessons: Lesson[];
  themeColor: string;
}

interface Exercise {
  id: number;
  type: 'translate' | 'choice';
  question: string;
  instruction: string;
  options: string[];
  answer: string | string[];
}

const A1_CURRICULUM: Unit[] = [
  {
    id: 'u1',
    number: 1,
    title: 'Premiers Pas',
    description: 'Saudações e o básico do francês',
    themeColor: 'bg-primary',
    lessons: [
      { id: 'u1-l1', title: 'Salutations', icon: 'handshake', type: 'lesson', isLocked: false, isCompleted: false },
      { id: 'u1-l2', title: 'Alphabet', icon: 'font_download', type: 'grammar', isLocked: true, isCompleted: false },
      { id: 'u1-l3', title: 'Nombres 0-20', icon: '123', type: 'lesson', isLocked: true, isCompleted: false },
      { id: 'u1-q1', title: 'Quiz Base', icon: 'psychology', type: 'quiz', isLocked: true, isCompleted: false },
    ]
  },
  {
    id: 'u2',
    number: 2,
    title: 'Qui suis-je?',
    description: 'Nacionalidade e Profissões',
    themeColor: 'bg-indigo-500',
    lessons: [
      { id: 'u2-l1', title: 'Verbe Être', icon: 'menu_book', type: 'grammar', isLocked: true, isCompleted: false },
      { id: 'u2-l2', title: 'Professions', icon: 'work', type: 'lesson', isLocked: true, isCompleted: false },
      { id: 'u2-l3', title: 'Pays', icon: 'public', type: 'lesson', isLocked: true, isCompleted: false },
      { id: 'u2-b1', title: 'Identité', icon: 'badge', type: 'boss', isLocked: true, isCompleted: false },
    ]
  },
  {
    id: 'u3',
    number: 3,
    title: 'Ma Famille',
    description: 'Membros e Possessivos',
    themeColor: 'bg-emerald-500',
    lessons: [
      { id: 'u3-l1', title: 'La Famille', icon: 'family_restroom', type: 'lesson', isLocked: true, isCompleted: false },
      { id: 'u3-l2', title: 'Possessifs', icon: 'assignment_ind', type: 'grammar', isLocked: true, isCompleted: false },
      { id: 'u3-q1', title: 'Quiz Famille', icon: 'quiz', type: 'quiz', isLocked: true, isCompleted: false },
    ]
  }
];

const MOCK_EXERCISES: Exercise[] = [
  {
    id: 1,
    type: 'translate',
    instruction: 'Traduza esta frase',
    question: 'Bonjour, ça va ?',
    options: ['Bom dia', 'como', 'vai', 'você', 'tudo', 'bem'],
    answer: ['Bom dia', 'tudo', 'bem']
  }
];

const HomeView: React.FC<HomeViewProps> = ({ language }) => {
  const t = getT(language).home;
  const [xp, setXp] = useState(120);
  const [hearts, setHearts] = useState(5);
  const [isLessonActive, setIsLessonActive] = useState(false);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  
  // Game States
  const [currentExIndex, setCurrentExIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [lessonFinished, setLessonFinished] = useState(false);

  // Módulos e Lições
  const [units, setUnits] = useState<Unit[]>(A1_CURRICULUM);

  const flatLessons = useMemo(() => units.flatMap(u => u.lessons), [units]);

  const activeUnit = useMemo(() => {
    return units.find(u => u.lessons.some(l => !l.isCompleted && !l.isLocked)) || units[0];
  }, [units]);

  const totalProgress = useMemo(() => {
    const completed = flatLessons.filter(l => l.isCompleted).length;
    return Math.round((completed / flatLessons.length) * 100);
  }, [flatLessons]);

  const handleStartLesson = (lessonId: string, isLocked: boolean) => {
    if (isLocked) return;
    setActiveLessonId(lessonId);
    setIsLessonActive(true);
    setCurrentExIndex(0);
    setLessonFinished(false);
    setIsChecked(false);
    setSelectedWords([]);
  };

  const handleCheck = () => {
    const currentExercise = MOCK_EXERCISES[currentExIndex];
    const correct = JSON.stringify(selectedWords) === JSON.stringify(currentExercise.answer);
    setIsCorrect(correct);
    setIsChecked(true);
    if (!correct) setHearts(h => Math.max(0, h - 1));
  };

  const finishLesson = () => {
    if (activeLessonId) {
      setUnits(prevUnits => {
        const newUnits = [...prevUnits];
        // Encontrar índice da lição atual na lista flat
        const currentIdx = flatLessons.findIndex(l => l.id === activeLessonId);
        
        // Atualizar unidades
        return newUnits.map(unit => ({
          ...unit,
          lessons: unit.lessons.map((lesson, lIdx) => {
            const globalIdx = flatLessons.findIndex(fl => fl.id === lesson.id);
            
            if (lesson.id === activeLessonId) {
              return { ...lesson, isCompleted: true };
            }
            // Desbloquear a lição imediatamente seguinte
            if (globalIdx === currentIdx + 1) {
              return { ...lesson, isLocked: false };
            }
            return lesson;
          })
        }));
      });
    }

    setIsLessonActive(false);
    setLessonFinished(false);
    setXp(prev => prev + 25);
  };

  if (isLessonActive) {
    const currentExercise = MOCK_EXERCISES[currentExIndex];
    return (
      <div className="fixed inset-0 z-[200] bg-white dark:bg-slate-950 flex flex-col animate-fade-in">
        <header className="p-4 flex items-center gap-4 border-b border-slate-100 dark:border-slate-800">
          <button onClick={() => setIsLessonActive(false)} className="text-slate-400 hover:text-slate-600">
            <span className="material-symbols-outlined text-3xl font-bold">close</span>
          </button>
          <div className="flex-1 h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-secondary transition-all duration-500 rounded-full" 
              style={{ width: `${((currentExIndex + (isChecked ? 1 : 0)) / MOCK_EXERCISES.length) * 100}%` }}
            ></div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-red-50 dark:bg-red-900/20 rounded-xl">
            <span className="material-symbols-outlined text-danger fill-1 text-xl">favorite</span>
            <span className="font-bold text-danger text-sm">{hearts}</span>
          </div>
        </header>

        <main className="flex-1 flex flex-col px-6 py-8">
          {!lessonFinished ? (
            <div className="animate-fade-in">
              <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white mb-8">{currentExercise.instruction}</h2>
              <div className="flex items-start gap-4 mb-10">
                <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="material-symbols-outlined text-3xl">face</span>
                </div>
                <div className="relative bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-5 rounded-3xl rounded-tl-none shadow-sm">
                  <p className="text-lg font-bold text-slate-700 dark:text-slate-200">{currentExercise.question}</p>
                </div>
              </div>
              <div className="flex flex-col gap-8">
                <div className="min-h-[100px] border-b-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-wrap gap-2.5 p-2">
                  {selectedWords.map((word, idx) => (
                    <button key={idx} onClick={() => !isChecked && setSelectedWords(prev => prev.filter((_, i) => i !== idx))} className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 px-5 py-2.5 rounded-2xl font-bold shadow-sm">{word}</button>
                  ))}
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  {currentExercise.options.filter(opt => !selectedWords.includes(opt)).map((word, idx) => (
                    <button key={idx} disabled={isChecked} onClick={() => setSelectedWords(prev => [...prev, word])} className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 px-5 py-2.5 rounded-2xl font-bold shadow-btn hover:bg-slate-50 disabled:opacity-30">{word}</button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-bounce-in">
              <div className="w-32 h-32 bg-secondary/20 rounded-full flex items-center justify-center text-secondary mb-6 shadow-xl border-4 border-secondary/10">
                <span className="material-symbols-outlined text-7xl fill-1">verified</span>
              </div>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">Etapa Concluída!</h2>
              <p className="text-slate-500 dark:text-slate-400 mb-10 font-medium">Você desbloqueou o próximo amuleto da sua trilha!</p>
            </div>
          )}
        </main>

        <footer className={`p-6 pb-10 transition-all duration-300 ${isChecked ? (isCorrect ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30') : ''}`}>
          <div className="max-w-md mx-auto w-full">
            {isChecked && !lessonFinished && (
              <div className="flex items-center gap-3 mb-6 animate-slide-up">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg ${isCorrect ? 'bg-secondary' : 'bg-danger'}`}>
                  <span className="material-symbols-outlined text-2xl font-bold">{isCorrect ? 'check' : 'close'}</span>
                </div>
                <p className={`font-black uppercase tracking-widest text-sm ${isCorrect ? 'text-secondary' : 'text-danger'}`}>{isCorrect ? 'Excelente!' : 'Ops! Tente novamente'}</p>
              </div>
            )}
            <button 
              disabled={selectedWords.length === 0 && !isChecked}
              onClick={isChecked ? (lessonFinished ? finishLesson : () => setLessonFinished(true)) : handleCheck}
              className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm shadow-btn transition-all active:translate-y-1 active:shadow-none ${!isChecked ? 'bg-primary text-white disabled:bg-slate-200' : (isCorrect ? 'bg-secondary text-white' : 'bg-danger text-white')}`}
            >
              {isChecked ? (lessonFinished ? 'Concluir' : t.continue) : 'Verificar'}
            </button>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full">
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <h2 className="text-[10px] font-black text-primary uppercase tracking-widest">Francês A1</h2>
            <p className="text-xs font-bold text-slate-800 dark:text-white">Trilha de Aprendizado</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-white dark:bg-slate-800 border rounded-xl px-2.5 py-1.5 shadow-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-gold text-lg fill-1">bolt</span>
              <span className="text-gold font-bold text-xs">{xp}</span>
            </div>
            <div className="bg-white dark:bg-slate-800 border rounded-xl px-2.5 py-1.5 shadow-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-danger text-lg fill-1">favorite</span>
              <span className="text-danger font-bold text-xs">{hearts}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col py-6 relative w-full pb-48">
        {units.map((unit, uIdx) => (
          <section key={unit.id} className="w-full mb-12">
            <div className={`mx-4 p-5 rounded-2xl ${unit.themeColor} text-white shadow-lg mb-10`}>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-1">Unidade {unit.number}</p>
              <h3 className="text-xl font-black">{unit.title}</h3>
              <p className="text-xs opacity-90">{unit.description}</p>
            </div>

            <div className="relative flex flex-col items-center gap-12 py-4">
              <div className="absolute left-1/2 top-0 bottom-0 w-2 -translate-x-1/2 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
              {unit.lessons.map((lesson, lIdx) => (
                <div 
                  key={lesson.id} 
                  className={`flex flex-col items-center gap-3 transition-all duration-500 ${lesson.isLocked ? 'opacity-40 grayscale' : 'opacity-100'}`}
                  style={{ transform: `translateX(${(lIdx + uIdx) % 2 === 0 ? '-25px' : '25px'})` }}
                >
                  <div className="relative">
                    {!lesson.isLocked && !lesson.isCompleted && (
                      <div className={`absolute inset-[-6px] rounded-full animate-ping ${unit.themeColor} opacity-20`}></div>
                    )}
                    <button 
                      onClick={() => handleStartLesson(lesson.id, lesson.isLocked)}
                      className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-all shadow-btn border-4 border-white dark:border-slate-900 active:translate-y-1 active:shadow-none ${
                        lesson.isCompleted ? 'bg-secondary text-white' : lesson.isLocked ? 'bg-slate-200 text-slate-400' : unit.themeColor + ' text-white'
                      }`}
                    >
                      <span className="material-symbols-outlined text-2xl sm:text-3xl font-bold">
                        {lesson.isCompleted ? 'check_circle' : lesson.isLocked ? 'lock' : lesson.icon}
                      </span>
                    </button>
                    {lesson.isCompleted && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-secondary border-2 border-white dark:border-slate-900 rounded-full flex items-center justify-center text-white animate-bounce-in shadow-sm">
                        <span className="material-symbols-outlined text-[10px] font-bold">workspace_premium</span>
                      </div>
                    )}
                  </div>
                  <span className={`text-[9px] font-black uppercase tracking-widest text-center max-w-[80px] leading-tight ${lesson.isLocked ? 'text-slate-400' : 'text-slate-700 dark:text-slate-300'}`}>
                    {lesson.title}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      <div className="fixed bottom-[85px] left-0 right-0 z-40 px-4 max-w-md mx-auto pointer-events-none">
        <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-4 shadow-2xl pointer-events-auto transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${activeUnit.themeColor} text-white flex items-center justify-center shadow-md`}>
                <span className="material-symbols-outlined text-xl">emoji_events</span>
              </div>
              <div>
                <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-0.5">Sua Jornada</p>
                <h4 className="text-sm font-black text-slate-800 dark:text-white">Progresso de Nível</h4>
              </div>
            </div>
            <span className="text-xs font-black text-primary">{totalProgress}%</span>
          </div>
          <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-4">
            <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${totalProgress}%` }}></div>
          </div>
          <button 
            onClick={() => {
              const next = flatLessons.find(l => !l.isCompleted && !l.isLocked);
              if (next) handleStartLesson(next.id, false);
            }}
            className="w-full py-3.5 bg-primary text-white font-black rounded-2xl shadow-btn active:translate-y-1 active:shadow-none transition-all uppercase tracking-widest text-xs"
          >
            {totalProgress === 100 ? 'Revisar' : t.continue}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeView;
