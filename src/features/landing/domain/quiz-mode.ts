/** 앱의 퀴즈 종류. 랜딩에서 보여주는 순서도 이 순서입니다. */
export enum QuizMode {
  Flashcard = 'flashcard',
  MultipleChoice = 'multiple-choice',
  Dictation = 'dictation',
  Blinker = 'blinker',
}

export const quizModes: readonly QuizMode[] = Object.values(QuizMode);

/** 퀴즈 데모에 쓰는 단어. 앱 단어처럼 품사와 여러 뜻을 가집니다. */
export interface QuizWord {
  word: string;
  /** 품사 */
  pos: string;
  meanings: string[];
}

/** 단어 표시(앱 Familiar). 발바닥 버튼을 누를 때마다 바뀝니다. */
export enum Familiar {
  Unmarked = 'unmarked',
  Familiar = 'familiar',
  Unfamiliar = 'unfamiliar',
}

/** 발바닥을 눌렀을 때 다음 표시. 앱 기본 설정(외운 단어 먼저)의 순서입니다. */
export const nextFamiliar: Record<Familiar, Familiar> = {
  [Familiar.Unmarked]: Familiar.Familiar,
  [Familiar.Familiar]: Familiar.Unfamiliar,
  [Familiar.Unfamiliar]: Familiar.Unmarked,
};
