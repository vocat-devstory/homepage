import { trackAttrs as coreTrackAttrs, trackSectionAttrs as coreTrackSectionAttrs } from '@core/analytics/analytics';
import { trackClick as coreTrackClick } from '@core/analytics/track';

/**
 * 랜딩에서 GA로 보내는 누른 것(click_target)과 섹션 이름(section_name).
 * 세부 값(click_label)은 이미 있는 enum 값을 씁니다: 스토어(Store), 언어(Locale), 퀴즈 종류(QuizMode), 미는 방향(SwipeDirection), 채점 결과(AnswerResult).
 */

export enum TrackTarget {
  HeaderLogo = 'header_logo',
  HeaderDownload = 'header_download',
  LanguageMenu = 'language_menu',
  LanguageOption = 'language_option',
  ThemeToggle = 'theme_toggle',
  StoreButton = 'store_button',
  ContactEmail = 'contact_email',
  FooterLanguage = 'footer_language',
  ScrollTop = 'scroll_top',
  QuizTab = 'quiz_tab',
  // 아래는 퀴즈 데모 폰 안. 여러 퀴즈에 있는 버튼은 세부 값이 퀴즈 종류입니다.
  QuizNero = 'quiz_nero',
  QuizPaw = 'quiz_paw',
  QuizSpeak = 'quiz_speak',
  QuizPrevious = 'quiz_previous',
  QuizNext = 'quiz_next',
  QuizShowAnswer = 'quiz_show_answer',
  /** 플래시카드 O·X 버튼. 세부 값은 미는 방향 */
  FlashcardSwipeButton = 'flashcard_swipe_button',
  /** 플래시카드를 끌어서 넘김. 세부 값은 미는 방향 */
  FlashcardDrag = 'flashcard_drag',
  FlashcardRewind = 'flashcard_rewind',
  /** 객관식 보기. 세부 값은 그 보기가 정답인지 */
  ChoiceTile = 'choice_tile',
  /** 받아쓰기 제출. 세부 값은 채점 결과 */
  DictationSubmit = 'dictation_submit',
  DictationClear = 'dictation_clear',
  DictationRetry = 'dictation_retry',
  BlinkerPlay = 'blinker_play',
  BlinkerPause = 'blinker_pause',
}

export enum TrackSection {
  Hero = 'hero',
  Glance = 'glance',
  Forgetting = 'forgetting',
  WordReport = 'word_report',
  Quiz = 'quiz',
  Features = 'features',
  Ownership = 'ownership',
  Reviews = 'reviews',
  Closing = 'closing',
  Footer = 'footer',
}

export const trackAttrs = (target: TrackTarget, label?: string): Record<string, string> => coreTrackAttrs(target, label);

export const trackSectionAttrs = (section: TrackSection): Record<string, string> => coreTrackSectionAttrs(section);

/** 브라우저 스크립트에서 직접 보낼 때 씁니다. */
export const trackClick = (element: Element, target: TrackTarget, label?: string): void => coreTrackClick(element, target, label);
