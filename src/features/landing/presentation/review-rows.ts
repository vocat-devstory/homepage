/**
 * 리뷰 벽의 줄 나누기 규칙. 페이지를 만들 때(처음 줄)와 브라우저에서 줄을 더 붙일 때 같은 규칙을 씁니다.
 */
import { localePath, type Locale } from '@core/i18n/locale';
import type { Review } from '../domain/review';

/** 카드에 보여 주는 부분. 나머지 줄을 브라우저로 보낼 때도 이 모양으로 보냅니다. */
export type ReviewCardData = Pick<Review, 'author' | 'title' | 'body'>;

/** 한 줄에 담는 리뷰 수 */
const REVIEWS_PER_ROW = 6;
/** 페이지에 처음부터 그려 두는 줄 수. 나머지 줄은 끝에 가까워지면 불러옵니다. */
export const INITIAL_ROWS = 4;
/** 끝에 가까워질 때마다 더 붙이는 줄 수 */
export const ROWS_PER_LOAD = 2;
/** 카드 하나가 지나가는 데 걸리는 시간(초). 줄의 속도를 카드 수와 상관없이 같게 맞춥니다. */
const SECONDS_PER_CARD = 9;
/** 한 바퀴(트랙의 절반)에 들어가는 최소 카드 수. 넓은 화면에서도 줄 끝이 비지 않게 합니다. */
const MIN_CARDS_PER_LAP = 8;

export const toCardData = ({ author, title, body }: Review): ReviewCardData => (title ? { author, title, body } : { author, body });

/** 리뷰를 앞에서부터 순서대로 줄에 나눕니다. 마지막 줄만 짧아지지 않게 줄마다 수를 고르게 맞춥니다. */
export function splitRows<T>(reviews: readonly T[]): T[][] {
  const rowCount = Math.ceil(reviews.length / REVIEWS_PER_ROW);
  const boundary = (row: number) => Math.floor((row * reviews.length) / rowCount);
  return Array.from({ length: rowCount }, (_, row) => reviews.slice(boundary(row), boundary(row + 1)));
}

export interface TrackCard<T> {
  review: T;
  /** 끊김 없이 돌게 하려고 반복한 사본. 화면 읽기 프로그램에는 숨깁니다. */
  copy: boolean;
}

/**
 * 한 줄의 트랙. 한 바퀴 분량의 카드를 두 번 이어 붙여서, 절반만큼 움직인 뒤 처음으로 돌아가도 끊겨 보이지 않습니다.
 */
export function trackOf<T>(own: readonly T[]): { cards: TrackCard<T>[]; duration: string } {
  const lap = Array.from({ length: Math.ceil(MIN_CARDS_PER_LAP / own.length) }, () => own).flat();
  return {
    cards: [...lap, ...lap].map((review, index) => ({ review, copy: index >= own.length })),
    duration: `${lap.length * SECONDS_PER_CARD}s`,
  };
}

/** 줄마다 왼쪽, 오른쪽으로 번갈아 흐릅니다. */
export const isReversedRow = (rowIndex: number): boolean => rowIndex % 2 === 1;

/** 처음 줄 다음부터의 줄을 담은 파일 주소 */
export const moreReviewsPath = (locale: Locale): string => `${localePath(locale)}reviews.json`;
