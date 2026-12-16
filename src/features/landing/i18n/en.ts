import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { QuizMode } from '../domain/quiz-mode';
import { AppScreen } from '../domain/app-screen';
import type { LandingMessages } from './landing-messages';

export const en: LandingMessages = {
  meta: {
    title: 'VoCat - My Own Vocabulary',
    description:
      'VoCat is a vocabulary app that uses FSRS to bring each word back right before you forget it. Four quiz types, home and lock screen widgets, word notifications, offline use and Google Drive backup.',
  },
  header: {
    themeToggle: 'Switch light and dark mode',
    languageMenu: 'Language',
    download: 'Get the app',
  },
  stores: {
    [Store.AppStore]: { action: 'Download on the', name: 'App Store' },
    [Store.GooglePlay]: { action: 'Get it on', name: 'Google Play' },
  },
  hero: {
    titleLines: ['Before you forget,', 'we bring it back.'],
    lead: 'VoCat works out when you’re about to forget each word and shows it to you at that moment. So the words you learn stay with you.',
    screenAlt: 'The Everyday Spanish word list, showing each word’s part of speech, meaning, example and days until the next review',
  },
  forgetting: {
    title: 'Review less. Remember longer.',
    body: 'FSRS is a spaced repetition algorithm tuned on real study data. It works out how much of each word you still remember and brings it back only as it starts to fade. No time spent on words you already know, so more sticks in the same time.',
    learned: 'Learned',
    review: 'Review {value}',
    interval: '{value}d later',
  },
  wordReport: {
    title: 'Know the meaning, but not the spelling?',
    body: 'VoCat remembers each part of a word on its own: the word, its meaning, part of speech and example. Each one gets its own recall, accuracy and next review, so you only get asked about the part you’re shaky on.',
    screenAlt: 'The FSRS study history of desayuno, with recall for the word at 99%, meaning 93%, part of speech 91% and example 89%, each with its own next review, and the meaning row open to show a forgetting curve and the next review on Dec 20',
  },
  quiz: {
    title: 'One way to study gets old fast.',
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
  glance: {
    title: 'Your words find you, even with the app closed.',
    body: 'Every time you pick up your phone, a word is waiting. Dozens of quick reviews a day, without setting aside any time.',
    items: {
      [AppScreen.HomeWidget]: {
        title: 'Home screen widget',
        body: 'Show words from the lists you pick, with meaning, part of speech and example. You choose how often it changes.',
        screenAlt: 'A home screen widget showing desayuno, noun, breakfast and an example sentence',
      },
      [AppScreen.LockScreen]: {
        title: 'Lock screen and word notifications',
        body: 'Put a word on your lock screen (iPhone) and get word notifications as often as every 15 minutes.',
        screenAlt: 'A lock screen with word notifications for madrugar and merienda and a lock screen widget showing desayuno, breakfast',
      },
    },
  },
  ownership: {
    title: 'No Wi‑Fi needed. No word limit.',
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
  features: {
    title: 'Watch your progress pile up.',
    items: {
      [AppScreen.Calendar]: {
        title: 'Every word lands on a calendar.',
        body: 'Tap a day to see the words you added then, or start a quiz with just those words.',
        screenAlt: 'A December calendar with word counts on each day and the words added on the 11th',
      },
      [AppScreen.QuizPraise]: {
        title: 'Ace a quiz, get praised by a cat.',
        body: 'The cat has something different to say for every score. A perfect one earns you a little cheer.',
        screenAlt: 'A flash card quiz scored 100 with all 10 correct, and the cat saying “It’s great!”',
      },
      [AppScreen.Statistics]: {
        title: 'Know what to review today.',
        body: 'See your average recall and upcoming reviews at a glance. Just do today’s share.',
        screenAlt: 'Study statistics showing 96.8% average recall, reviews left today and charts of study trend and upcoming reviews',
      },
      [AppScreen.DarkMode]: {
        title: 'Easy on the eyes at night.',
        body: 'Not a cat person? Switch to Nell the dog. Every theme comes in a dark version, so you can study in bed with the lights off.',
        screenAlt: 'Vocabulary lists in the black version of the Nell dog theme, with the dog peeking over each list',
      },
    },
  },
  reviews: {
    title: 'Don’t take our word for it.',
    summary: '{count} reviews on the App Store and Google Play, averaging {average} stars',
  },
  closing: {
    title: 'Learn it today. Still know it next month.',
    body: 'It’s free. Write down one word you don’t know, and VoCat takes care of the rest.',
  },
  footer: {
    contact: 'Contact',
  },
};
