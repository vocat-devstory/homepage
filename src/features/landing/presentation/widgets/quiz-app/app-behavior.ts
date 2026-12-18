/**
 * 퀴즈 섹션 앱 화면이 움직이는 데 쓰는 값. 브라우저 스크립트도 가져다 쓰므로 이미지나 글꼴 파일은 여기에 두지 않습니다(app-ui.ts에 둡니다).
 */

/** 앱 애니메이션 시간과 앱 퀴즈 기본 설정(ms) */
export const appTimings = {
  /** 버튼을 누를 때 색이 바뀌는 시간(clickAnimMilliseconds) */
  click: 60,
  /** 플래시카드가 날아가거나 돌아오는 시간 */
  swipe: 300,
  /** 플래시카드의 묻는 항목 이름이 사라지고 나타나는 시간 */
  targetLabel: 222,
  /** 답이 나온 뒤 다음 문제로 넘어가기까지(autoNextMilliSec) */
  autoNext: 1000,
  /** 깜빡이에서 뜻을 다 읽고 단어로 넘어가기 전(blinkerIntervalMilliSec) */
  blinkerInterval: 500,
  /** 깜빡이에서 단어를 읽고 다음 단어로 넘어가기 전(blinkerQuizIntervalMilliSec) */
  blinkerQuizInterval: 1000,
  /** 깜빡이에서 항목 하나를 소리 내어 읽는 시간. 앱은 읽기가 끝날 때까지 기다리고, 여기서는 소리 없이 이만큼 기다립니다. */
  speak: 700,
} as const;

/** 플래시카드를 미는 방향. 왼쪽은 모르는 단어(X), 오른쪽은 아는 단어(O)입니다. */
export enum SwipeDirection {
  Left = 'left',
  Right = 'right',
}

/** 고른 답의 결과. 스타일에서는 `[data-result='right']`처럼 씁니다. */
export enum AnswerResult {
  Right = 'right',
  Wrong = 'wrong',
}

/** 탭에서 고른 화면에 붙는 속성. 고르지 않은 화면은 보이지 않습니다. */
export const ACTIVE_SCREEN_ATTRIBUTE = 'data-active';

/** 화면이 보이게 되거나 가려질 때 그 화면 요소에 보내는 이벤트. detail은 보이는지 여부입니다. */
export const SCREEN_VISIBILITY_EVENT = 'quiz-app-screen-visibility';

/** 문제 칸(QuizContent)에 붙으면 단어와 품사까지 보여 줍니다. 없으면 뜻만 보입니다. */
export const ANSWER_SHOWN_ATTRIBUTE = 'data-answer-shown';

/** 여러 문제나 단어 가운데 지금 보이는 것에 붙는 속성. 나머지는 자리는 차지하되 보이지 않습니다. */
export const CURRENT_ATTRIBUTE = 'data-current';

/** 글자를 칸에 맞춰 줄이는 요소에 붙는 속성. 스크립트가 줄일 배율을 `--fit`으로 정합니다. */
export const FIT_ATTRIBUTE = 'data-app-fit';

/** 깜빡이에서 지금 읽는 단어나 뜻에 붙는 속성 */
export const SPEAKING_ATTRIBUTE = 'data-speaking';

/** 객관식 보기의 상태(앱 MultipleChoiceTileCondition). 스타일에서는 `[data-state='right']`처럼 씁니다. */
export enum ChoiceState {
  Selectable = 'selectable',
  Right = 'right',
  Wrong = 'wrong',
  NotSelected = 'not-selected',
}

/** 동작 줄이기를 켰는지 */
export const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;
