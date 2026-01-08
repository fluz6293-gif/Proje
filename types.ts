
export enum View {
  HOME = 'home',
  CHAT = 'chat',
  LIBRARY = 'library',
  ANKI = 'anki',
  PROFILE = 'profile'
}

export type Language = 'PT' | 'EN' | 'FR';

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  translation?: string;
  audio?: string;
  correctionHint?: {
    original: string;
    correct: string;
    explanation: string;
  };
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  example: string;
  note?: string;
  audio?: string;
}

export interface Article {
  id: string;
  title: string;
  description: string;
  content: string[];
  vocabulary: { word: string; translation: string; pronunciation?: string }[];
  level: 'A1' | 'A2' | 'B1';
  duration: string;
  category: string;
  icon: string;
  gradient: string;
}
