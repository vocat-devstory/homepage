/** 랜딩에 넣는 앱 화면. 시뮬레이터(iPhone, 402×874pt)에서 상태 바까지 통째로 찍은 것입니다. */
export enum AppScreen {
  WordList = 'word-list',
  Calendar = 'calendar',
  /** 퀴즈를 100점 맞았을 때 고양이가 칭찬하는 결과 화면 */
  QuizPraise = 'quiz-praise',
  Statistics = 'statistics',
  /** 강아지 넬 테마의 블랙 버전으로 본 단어장 목록 */
  DarkMode = 'dark-mode',
  /** 단어 하나의 FSRS 학습 기록(항목별 기억률과 망각 곡선) */
  WordReport = 'word-report',
  /** 홈 화면 위젯 */
  HomeWidget = 'home-widget',
  /** 잠금화면 위젯과 단어 알림 */
  LockScreen = 'lock-screen',
}

/** 첫 화면 폰에 띄우는 화면 */
export const HERO_SCREEN = AppScreen.WordList;

/** 단어별 학습 기록 섹션의 폰에 띄우는 화면 */
export const WORD_REPORT_SCREEN = AppScreen.WordReport;

/** 기능 소개에서 지그재그로 보여주는 화면. 보여주는 순서도 이 순서입니다. */
export const featureScreens = [AppScreen.Calendar, AppScreen.QuizPraise, AppScreen.Statistics, AppScreen.DarkMode] as const;

export type FeatureScreen = (typeof featureScreens)[number];

/** 앱 밖(홈 화면, 잠금화면)에서 단어를 보여주는 화면. 나란히 놓는 순서도 이 순서입니다. */
export const glanceScreens = [AppScreen.HomeWidget, AppScreen.LockScreen] as const;

export type GlanceScreen = (typeof glanceScreens)[number];
