import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { QuizMode } from '../domain/quiz-mode';
import type { LandingMessages } from './landing-messages';

export const en: LandingMessages = {
  meta: {
    title: 'VoCat - My Own Vocabulary',
    description:
      'VoCat is a vocabulary app that brings each word back right before you forget it. Autofill meanings, four quiz types, offline use and Google Drive backup.',
  },
  header: {
    themeToggle: 'Switch light and dark mode',
    languageMenu: 'Language',
  },
  stores: {
    [Store.AppStore]: { action: 'Download on the', name: 'App Store' },
    [Store.GooglePlay]: { action: 'Get it on', name: 'Google Play' },
  },
  hero: {
    titleLines: ['Before you forget,', 'we bring it back.'],
    lead: 'VoCat works out when you’re about to forget each word and shows it to you at that moment. So the words you learn stay with you.',
    word: 'efímero',
    meaning: 'short-lived, fleeting',
    retention: 'Recall {value}%',
    day: 'Day {value}',
    reviewHint: 'Tap the word to review it now.',
    reviewButton: 'Review now',
    withReview: 'Reviewing with VoCat',
    withoutReview: 'Never reviewing',
    target: 'Target recall {value}%',
    chartDescription:
      'Without review, recall keeps dropping. Reviewing each time recall reaches the target lifts it back up, and the gap until the next review grows longer each time.',
    replay: 'Play again',
  },
  autofill: {
    title: 'Type the word. We fill in the rest.',
    body: 'Enter a word and tap Autofill to get its meaning, part of speech and synonyms. Add photos, example sentences and notes as you like.',
    wordLabel: 'Word',
    action: 'Autofill',
    reset: 'Clear',
    fieldLabels: {
      meaning: 'Meaning',
      partOfSpeech: 'Part of speech',
      synonyms: 'Synonyms',
    },
    samples: [
      { word: 'sobremesa', meaning: 'time spent talking at the table after a meal', partOfSpeech: 'Noun', synonyms: 'charla, tertulia' },
      { word: 'aprovechar', meaning: 'to make the most of', partOfSpeech: 'Verb', synonyms: 'utilizar, disfrutar' },
      { word: 'madrugada', meaning: 'the early hours of the morning', partOfSpeech: 'Noun', synonyms: 'alba, amanecer' },
    ],
  },
  quiz: {
    title: 'Four ways to learn a word.',
    body: 'Flip cards, pick from choices, spell it out, or just listen. Then retry only the words you missed.',
    modes: {
      [QuizMode.Flashcard]: { name: 'Flashcards', description: 'Flip through cards and sort what you know from what you don’t.' },
      [QuizMode.MultipleChoice]: { name: 'Multiple choice', description: 'Pick the right word from four options.' },
      [QuizMode.Dictation]: { name: 'Dictation', description: 'See the meaning, type the spelling.' },
      [QuizMode.Blinker]: { name: 'Blinker', description: 'Words and meanings play on a loop, out loud. On the bus, at the gym.' },
    },
    words: [
      { word: 'mariposa', meaning: 'butterfly' },
      { word: 'abrazo', meaning: 'hug' },
      { word: 'ventana', meaning: 'window' },
      { word: 'cumpleaños', meaning: 'birthday' },
    ],
    flashcard: {
      flip: 'Tap to see the meaning',
      know: 'I know it',
      dontKnow: 'Not yet',
    },
    multipleChoice: {
      prompt: 'Pick the word that matches.',
    },
    dictation: {
      prompt: 'Type the word for this meaning.',
      placeholder: 'Spanish word',
      check: 'Check',
      wrong: 'Answer: {answer}',
      correct: 'Correct!',
      next: 'Next word',
    },
    blinker: {
      caption: 'Word and meaning take turns. In the app, they’re read aloud too.',
    },
  },
  ownership: {
    title: 'Works offline. Your words stay yours.',
    points: {
      [OwnershipPoint.Offline]: { title: 'Offline', body: 'Use the app without an internet connection.' },
      [OwnershipPoint.Unlimited]: { title: 'No word limit', body: 'Make as many lists and words as you want.' },
      [OwnershipPoint.Import]: { title: 'Import from Excel or Google Sheets', body: 'Bring in a word list you already have as a CSV file.' },
      [OwnershipPoint.Backup]: {
        title: 'Google Drive backup and sync',
        body: 'Back up in one tap and keep your phone and tablet in sync.',
      },
      [OwnershipPoint.Share]: { title: 'Share lists', body: 'Send a list to a friend and study together.' },
    },
  },
  reviews: {
    title: 'What learners are saying',
    summary: '{count} reviews on the App Store and Google Play, averaging {average} stars',
  },
  closing: {
    title: 'Start with one word you don’t know today.',
    body: 'VoCat is free to download. Nero the cat is waiting.',
  },
  footer: {
    contact: 'Contact',
  },
};
