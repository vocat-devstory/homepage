/** 앱의 퀴즈 종류. 랜딩에서 보여주는 순서도 이 순서입니다. */
export enum QuizMode {
  Flashcard = 'flashcard',
  MultipleChoice = 'multiple-choice',
  Dictation = 'dictation',
  Blinker = 'blinker',
}

export const quizModes: readonly QuizMode[] = Object.values(QuizMode);

/** 퀴즈 데모에 쓰는 단어 */
export interface QuizWord {
  word: string;
  meaning: string;
}
