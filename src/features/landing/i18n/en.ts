import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { QuizMode } from '../domain/quiz-mode';
import { AppScreen } from '../domain/app-screen';
import type { LandingMessages } from './landing-messages';

export const en: LandingMessages = {
  meta: {
    title: 'VoCat - My Own Vocabulary',
    description:
      'Write down words you don’t know, and VoCat keeps showing them in widgets and notifications, then quizzes you with FSRS right before you forget. Four quiz types, no word limit, offline use and Google Drive backup.',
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
    titleLines: ['Just write new words down.', 'We’ll show them again before you forget.'],
    lead: 'Found a word you don’t know in class, in a book or on a show? Save it in VoCat. It keeps showing up in widgets and notifications, and VoCat asks you again right before you forget it.',
    screenAlt: 'VoCat intro screen: desayuno fades line by line, then comes back highlighted, above the words “The word list that shows words again before you forget”',
    banner: {
      word: 'desayuno',
      meaning: 'breakfast',
      taglineLines: ['The word list that', 'shows words again', 'before you forget'],
    },
  },
  capture: {
    title: 'You write words down, then never look again.',
    body: 'Writing a word down is easy. Going back to it is the hard part. VoCat brings your saved words back to you on its own. Already have a list in Excel or Google Sheets? Bring it all in at once.',
  },
  forgetting: {
    title: 'Asked again right before you forget.',
    body: 'VoCat uses FSRS, a spaced repetition algorithm, to work out when you’ll forget each word. It asks you just before then, and the better you know a word, the further out its next review goes. No time spent on words you already know.',
    learned: 'Learned',
    review: 'Review {value}',
    interval: '{value}d later',
  },
  wordReport: {
    title: 'No need to go over everything again.',
    body: 'VoCat tracks the word, its meaning, part of speech and example separately, and asks only about what you’re shaky on. Know the meaning but not the spelling? You get asked the spelling.',
    screenAlt: 'The FSRS study history of desayuno, with recall for the word at 99%, meaning 93%, part of speech 91% and example 89%, each with its own next review, and the meaning row open to show a forgetting curve and the next review on Dec 20',
  },
  quiz: {
    title: 'Take a quiz, and you’ll know if it stuck.',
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
    title: 'See your words without opening the app.',
    body: 'Every time you look at your phone, a saved word is there. You keep seeing them without setting aside any time.',
    items: {
      [AppScreen.HomeWidget]: {
        title: 'Home screen widget',
        body: 'Show words from the lists you pick, with meaning, part of speech and example. You choose how often it changes.',
        screenAlt: 'A home screen widget showing desayuno, noun, breakfast and an example sentence',
      },
      [AppScreen.LockScreen]: {
        title: 'Lock screen and word notifications',
        body: 'Put a word on your lock screen and get word notifications as often as every 15 minutes.',
        screenAlt: 'A lock screen with word notifications for madrugar and merienda and a lock screen widget showing desayuno, breakfast',
      },
    },
  },
  ownership: {
    title: 'No limits. No internet. Any language.',
    points: {
      [OwnershipPoint.Unlimited]: { title: 'No word limit', body: 'Make as many lists and words as you want.' },
      [OwnershipPoint.Offline]: { title: 'Offline', body: 'Use the app without an internet connection.' },
      [OwnershipPoint.Languages]: { title: '{count} languages', body: 'English, Japanese, Chinese and many more. Whatever language you find a word in, you can save it.' },
      [OwnershipPoint.Backup]: {
        title: 'Google Drive backup and sync',
        body: 'Back up in one tap and keep your phone and tablet in sync.',
      },
      [OwnershipPoint.Share]: { title: 'Share lists', body: 'Send a list to a friend and study together.' },
    },
  },
  features: {
    title: 'A little every day, without falling off.',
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
    title: 'Found a new word today? Write it down now.',
    body: 'It’s free. Just write it down, and VoCat takes care of showing it to you again.',
  },
  footer: {
    contact: 'Contact',
  },
};
