
import { Language } from '../types';

export const translations = {
  PT: {
    nav: { home: 'Início', chat: 'IA', library: 'Artigos', anki: 'Anki', profile: 'Perfil' },
    home: { unit: 'Unidade', course: 'Francês A1', streak: 'Ofensiva', start: 'Começar', continue: 'Continuar', greetings: 'Saudações', restaurant: 'No Restaurante', grammar: 'Gramática Básica', lesson_part: 'Parte', finish_unit: 'Finalizar Unidade', summary_title: 'Resumo da Unidade', start_lesson: 'Começar Lição', lesson_completed: 'Lição Concluída!', xp_gained: 'Você mandou muito bem hoje. Ganhou +15 XP!' },
    chat: { title: 'Prática Livre', scenario: 'Cenário Ativo', hotel: 'Check-in no Hotel', respond: 'Responda em francês...', listen: 'Ouvir', translate: 'Traduzir', hint: 'Dica de Francês' },
    library: { title: 'Biblioteca', all: 'Todos', beginner: 'Iniciante', basic: 'Básico', inter: 'Interm.', articles: 'Artigos', done: 'Concluir Artigo', read_time: 'tempo de leitura', vocab: 'Vocabulário Chave' },
    anki: { title: 'Revisão Diária', to_review: 'A Revisar', new: 'Novos', accuracy: 'Precisão', french: 'Francês', portuguese: 'Português', touch: 'Toque para ver a tradução', hard: 'Difícil', good: 'Bom', easy: 'Fácil' },
    profile: { title: 'Configurações', display_lang: 'Idioma de Exibição', preferences: 'Preferências', notifications: 'Notificações', dark_mode: 'Modo Escuro', edit: 'Editar Perfil', logout: 'Sair da Conta' }
  },
  EN: {
    nav: { home: 'Home', chat: 'AI', library: 'Articles', anki: 'Anki', profile: 'Profile' },
    home: { unit: 'Unit', course: 'French A1', streak: 'Streak', start: 'Start', continue: 'Continue', greetings: 'Greetings', restaurant: 'At the Restaurant', grammar: 'Basic Grammar', lesson_part: 'Part', finish_unit: 'Finish Unit', summary_title: 'Unit Summary', start_lesson: 'Start Lesson', lesson_completed: 'Lesson Complete!', xp_gained: 'You did great today. Earned +15 XP!' },
    chat: { title: 'Free Practice', scenario: 'Active Scenario', hotel: 'Hotel Check-in', respond: 'Respond in French...', listen: 'Listen', translate: 'Translate', hint: 'French Tip' },
    library: { title: 'Library', all: 'All', beginner: 'Beginner', basic: 'Basic', inter: 'Interm.', articles: 'Articles', done: 'Finish Article', read_time: 'reading time', vocab: 'Key Vocabulary' },
    anki: { title: 'Daily Review', to_review: 'To Review', new: 'New', accuracy: 'Accuracy', french: 'French', portuguese: 'Portuguese', touch: 'Tap to see translation', hard: 'Hard', good: 'Good', easy: 'Easy' },
    profile: { title: 'Settings', display_lang: 'Display Language', preferences: 'Preferences', notifications: 'Notifications', dark_mode: 'Dark Mode', edit: 'Edit Profile', logout: 'Log Out' }
  },
  FR: {
    nav: { home: 'Accueil', chat: 'IA', library: 'Articles', anki: 'Anki', profile: 'Profil' },
    home: { unit: 'Unité', course: 'Français A1', streak: 'Série', start: 'Commencer', continue: 'Continuer', greetings: 'Salutations', restaurant: 'Au Restaurant', grammar: 'Grammaire de Base', lesson_part: 'Partie', finish_unit: 'Finir l\'unité', summary_title: 'Résumé de l\'unité', start_lesson: 'Commencer la leçon', lesson_completed: 'Leçon Terminée !', xp_gained: 'Vous avez assuré aujourd\'hui. +15 XP gagnés !' },
    chat: { title: 'Pratique Libre', scenario: 'Scénario Actif', hotel: 'Enregistrement Hôtel', respond: 'Répondez en français...', listen: 'Écouter', translate: 'Traduire', hint: 'Conseil Français' },
    library: { title: 'Bibliothèque', all: 'Tout', beginner: 'Débutant', basic: 'Basique', inter: 'Interm.', articles: 'Articles', done: 'Terminer l\'article', read_time: 'temps de lecture', vocab: 'Vocabulaire Clé' },
    anki: { title: 'Révision Quotidienne', to_review: 'À réviser', new: 'Nouveaux', accuracy: 'Précision', french: 'Français', portuguese: 'Portugais', touch: 'Appuyez pour voir la traduction', hard: 'Difficile', good: 'Bien', easy: 'Facile' },
    profile: { title: 'Paramètres', display_lang: 'Langue d\'affichage', preferences: 'Préférences', notifications: 'Notifications', dark_mode: 'Mode Sombre', edit: 'Modifier le profil', logout: 'Se déconnecter' }
  }
};

export const getT = (lang: Language) => translations[lang];
