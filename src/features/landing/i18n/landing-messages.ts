import type { Store } from '@core/config/external-links';
import type { FeatureScreen, GlanceScreen } from '../domain/app-screen';
import type { OwnershipPoint } from '../domain/ownership-point';
import type { Familiar, QuizMode, QuizWord } from '../domain/quiz-mode';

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
  /** 첫 화면을 지나면 오른쪽 아래에 나오는 맨 위로 버튼의 이름. 아이콘만 보이고 화면 읽기 프로그램이 읽습니다. */
  backToTop: string;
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
    /** 폰에 그린 앱 화면. 앱에도 있는 문구는 앱(intl_<언어>.arb)과 같게 씁니다. */
    app: {
      /** 앱 바 제목에 나오는 단어장 이름 */
      vocabulary: string;
      words: QuizWord[];
      /** 소리 내어 읽을 때 쓰는 단어와 뜻의 언어(BCP 47) */
      languages: { word: string; meaning: string };
      /** 앱 바 고양이 이름(앱 nero). 고양이 버튼 이름으로 읽힙니다. */
      nero: string;
      /** 고양이를 누르면 나오는 퀴즈 안내 말풍선(앱 quizView…Bubble, 한국어는 Nero 말투) */
      guides: Record<QuizMode, string>;
      /** 발바닥 버튼 이름(앱 familiar…)과 누른 뒤 뜨는 토스트(앱 markButtonTo…). 바뀐 뒤 표시 기준입니다. */
      familiar: Record<Familiar, { label: string; toast: string }>;
      /** 받아쓰기 입력 칸 안내(앱 quizViewDictationAnswerTextFormHint) */
      dictationHint: string;
      /** 맞음·틀림 표시(앱 rightAnswer, wrongAnswer) */
      right: string;
      wrong: string;
      /** 화면 읽기 프로그램이 읽는 버튼 이름. 재생과 일시 정지 말고는 앱 툴팁 문구입니다. */
      buttons: {
        dontKnow: string;
        know: string;
        rewind: string;
        previous: string;
        next: string;
        submit: string;
        retry: string;
        speak: string;
        showAnswer: string;
        play: string;
        pause: string;
      };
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
  };
  closing: {
    title: string;
    body: string;
  };
  footer: {
    contact: string;
  };
}
