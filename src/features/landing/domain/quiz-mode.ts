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
