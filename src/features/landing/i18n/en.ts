import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { Familiar, QuizMode } from '../domain/quiz-mode';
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
  backToTop: 'Back to top',
  stores: {
    [Store.AppStore]: { action: 'Download on the', name: 'App Store' },
    [Store.GooglePlay]: { action: 'Get it on', name: 'Google Play' },
  },
  hero: {
    titleLines: ['Keep seeing it, it sticks.', 'Your own word list'],
    lead: 'Study efficiently, with no limit on words.',
    screenAlt: 'VoCat intro screen: desayuno fades line by line, then comes back highlighted, above the words “We’ll show it again right before you forget”',
    banner: {
      word: 'desayuno',
      meaning: 'breakfast',
      taglineLines: ['We’ll show it again', 'right before you forget'],
    },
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
    body: 'VoCat tracks the word, its meaning, part of speech and example separately, and asks only about what you’re shaky on. Each one gets its own recall and next review, so if you know the word well but the meaning is fuzzy, the meaning comes back for review sooner.',
    screenAlt: 'The FSRS study history of desayuno, with recall for the word at 99%, meaning 93%, part of speech 91% and example 89%, each with its own next review, and the meaning row open to show a forgetting curve and the next review on Dec 20',
  },
  quiz: {
    title: 'Keep taking different quizzes, and the words stick.',
    body: 'Flip cards, pick from choices, spell it out, or just listen. Then retry only the words you missed.',
    tryHint: 'Click to try it yourself.',
    modes: {
      [QuizMode.Flashcard]: { name: 'Flashcards', description: 'Flip through cards and sort what you know from what you don’t.' },
      [QuizMode.MultipleChoice]: { name: 'Multiple choice', description: 'Pick the right word from four options.' },
      [QuizMode.Dictation]: { name: 'Dictation', description: 'See the meaning, type the spelling.' },
      [QuizMode.Blinker]: { name: 'Blinker', description: 'Words and meanings play on a loop, out loud. On the bus, at the gym.' },
    },
    app: {
      vocabulary: 'Everyday Spanish',
      words: [
        { word: 'mariposa', pos: 'noun', meanings: ['butterfly'] },
        { word: 'abrazo', pos: 'noun', meanings: ['hug', 'embrace'] },
        { word: 'ventana', pos: 'noun', meanings: ['window'] },
        { word: 'cumpleaños', pos: 'noun', meanings: ['birthday'] },
      ],
      languages: { word: 'es-ES', meaning: 'en-US' },
      nero: 'Nero',
      guides: {
        [QuizMode.Flashcard]: 'If you know this word, swipe right(🙆‍♂️) otherwise swipe left(🙅‍♀️)!',
        [QuizMode.MultipleChoice]: 'Choose the Word for the Meaning!',
        [QuizMode.Dictation]: 'Case, special characters, and strings in parentheses are ignored and graded.',
        [QuizMode.Blinker]:
          'If you press the play button at the bottom, the entire word will be read out to you. If you want to edit a word, just press and hold it.',
      },
      familiar: {
        [Familiar.Unmarked]: { label: 'Unmarked words', toast: 'Unmark' },
        [Familiar.Familiar]: { label: 'Familiar words', toast: 'Mark with familiar words' },
        [Familiar.Unfamiliar]: { label: 'Unfamiliar words', toast: 'Mark with Unfamiliar words' },
      },
      dictationHint: 'Please enter the Word.',
      right: 'Right',
      wrong: 'Wrong',
      buttons: {
        dontKnow: 'Unknown word',
        know: 'Word you know',
        rewind: 'Revert previous card',
        previous: 'Move to back',
        next: 'Move to next',
        submit: 'Submit',
        retry: 'Retry',
        speak: 'Read word',
        showAnswer: 'Show answer',
        play: 'Play',
        pause: 'Pause',
      },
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
      [OwnershipPoint.Import]: { title: 'Import from Excel, Google Sheets, CSV', body: 'Bring in a whole list from Excel, Google Sheets, or a CSV file at once.' },
      [OwnershipPoint.Offline]: { title: 'Works offline', body: 'Use the app without an internet connection.' },
      [OwnershipPoint.Languages]: { title: '{count} languages supported', body: 'English, Japanese, Chinese and many more. Whatever language you find a word in, you can save it.' },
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
  },
  closing: {
    title: 'Found a new word today? Write it down now.',
    body: 'It’s free. Just write it down, and VoCat takes care of showing it to you again.',
  },
  footer: {
    contact: 'Contact',
  },
};
