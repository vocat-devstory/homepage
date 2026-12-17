import type { Store } from '@core/config/external-links';
import type { FeatureScreen, GlanceScreen } from '../domain/app-screen';
import type { OwnershipPoint } from '../domain/ownership-point';
import type { QuizMode, QuizWord } from '../domain/quiz-mode';

/**
 * 랜딩 페이지의 모든 문구. 언어마다 이 타입을 채운 파일이 하나씩 있습니다.
 * `{name}` 자리는 formatMessage()가 값으로 바꿉니다.
 */
export interface LandingMessages {
  meta: {
    title: string;
    description: string;
  };
  header: {
    themeToggle: string;
    languageMenu: string;
    /** 첫 화면을 지나면 헤더에 나오는 다운로드 링크 */
    download: string;
  };
  /** 스토어 버튼에 쓰는 문구 */
  stores: Record<Store, { action: string; name: string }>;
  hero: {
    /** 줄마다 하나씩 */
    titleLines: string[];
    lead: string;
    /** 첫 화면 폰에 띄운 소개 배너를 그림 하나로 읽어 주는 대체 텍스트 */
    screenAlt: string;
    /** 첫 화면 폰에 띄운 소개 배너 */
    banner: {
      /** 흐려졌다가 형광펜과 함께 다시 나타나는 단어 */
      word: string;
      meaning: string;
      /** 배너 아래쪽 소개 문구. 줄마다 하나씩 */
      taglineLines: string[];
    };
  };
  /** 적어 두고 다시 안 보는 문제를 짚는 섹션 */
  capture: {
    title: string;
    body: string;
  };
  /** 복습 간격이 점점 길어지는 타임라인 섹션 */
  forgetting: {
    title: string;
    body: string;
    /** 타임라인 첫 점 */
    learned: string;
    /** {value}: 몇 번째 복습인지 */
    review: string;
    /** {value}: 앞 점에서 지난 날 */
    interval: string;
  };
  /** 단어 하나를 항목별로 따로 기억하는 FSRS 학습 기록 */
  wordReport: {
    title: string;
    body: string;
    screenAlt: string;
  };
  quiz: {
    title: string;
    body: string;
    modes: Record<QuizMode, { name: string; description: string }>;
    words: QuizWord[];
    flashcard: {
      flip: string;
      know: string;
      dontKnow: string;
    };
    multipleChoice: {
      prompt: string;
    };
    dictation: {
      prompt: string;
      placeholder: string;
      check: string;
      /** {answer}: 정답 */
      wrong: string;
      correct: string;
      next: string;
    };
    blinker: {
      caption: string;
    };
  };
  /** 위젯, 잠금화면, 단어 알림처럼 앱 밖에서 단어를 보여주는 기능 */
  glance: {
    title: string;
    body: string;
    items: Record<GlanceScreen, { title: string; body: string; screenAlt: string }>;
  };
  /** 다른 단어장 앱과 다른 점. 항목 문구의 {count}: 단어장 언어 수 */
  ownership: {
    title: string;
    points: Record<OwnershipPoint, { title: string; body: string }>;
  };
  /** 앱 화면과 설명을 번갈아 놓는 기능 소개 */
  features: {
    title: string;
    items: Record<FeatureScreen, { title: string; body: string; screenAlt: string }>;
  };
  reviews: {
    title: string;
    /** {count}: 리뷰 수, {average}: 평균 별점 */
    summary: string;
  };
  closing: {
    title: string;
    body: string;
  };
  footer: {
    contact: string;
  };
}
