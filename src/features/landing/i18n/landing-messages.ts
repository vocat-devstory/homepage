import type { Store } from '@core/config/external-links';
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
  };
  /** 스토어 버튼에 쓰는 문구 */
  stores: Record<Store, { action: string; name: string }>;
  hero: {
    /** 줄마다 하나씩 */
    titleLines: string[];
    lead: string;
    /** 데모 단어. 이 언어 사용자가 외울 법한 외국어 단어입니다. */
    word: string;
    meaning: string;
    /** {value}: 기억률(%) */
    retention: string;
    /** {value}: 처음 외운 뒤 지난 날 */
    day: string;
    /** 데모 단어를 누르면 무슨 일이 생기는지 알려 주는 문구 */
    reviewHint: string;
    /** 단어 버튼의 접근성 이름 */
    reviewButton: string;
    withReview: string;
    withoutReview: string;
    /** {value}: 목표 기억률(%) */
    target: string;
    chartDescription: string;
    replay: string;
  };
  autofill: {
    title: string;
    body: string;
    wordLabel: string;
    action: string;
    reset: string;
    fieldLabels: {
      meaning: string;
      partOfSpeech: string;
      synonyms: string;
    };
    /** 고를 수 있는 예시 단어. 첫 단어가 처음에 들어가 있습니다. */
    samples: {
      word: string;
      meaning: string;
      partOfSpeech: string;
      synonyms: string;
    }[];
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
  ownership: {
    title: string;
    points: Record<OwnershipPoint, { title: string; body: string }>;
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
