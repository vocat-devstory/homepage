/**
 * 첫 화면 망각곡선 데모에 쓰는 계산.
 * 기억률 식은 앱이 쓰는 FSRS의 것(R = (1 + F·t/S)^D)과 같습니다.
 * 복습 뒤 안정도가 늘어나는 정도는 데모용으로 줄인 식입니다. 앱의 실제 스케줄러와 다릅니다.
 */

const DECAY = -0.5;
const FACTOR = 19 / 81;

/** 앱의 기본 목표 기억률. 기억률이 여기까지 내려오면 복습할 때입니다. */
export const TARGET_RETENTION = 0.9;

/** 처음 외운 단어의 안정도(일). 이 식에서 안정도는 기억률이 목표에 닿는 날과 같습니다. */
export const INITIAL_STABILITY_DAYS = 1;

/** 마지막 복습 뒤 `elapsedDays`일이 지났을 때의 기억률(0~1) */
export const retrievability = (elapsedDays: number, stabilityDays: number): number =>
  (1 + (FACTOR * elapsedDays) / stabilityDays) ** DECAY;

/** 기억률이 낮을 때 복습할수록 다음 간격이 더 길어집니다. */
const STABILITY_GROWTH = 15;

/** 기억률 `retention`일 때 복습한 뒤의 새 안정도 */
export const stabilityAfterReview = (stabilityDays: number, retention: number): number =>
  stabilityDays * (1 + STABILITY_GROWTH * (1 - retention));

/** 안정도가 `stabilityDays`인 단어의 기억률이 `retention`까지 내려오는 데 걸리는 날 */
export const elapsedDaysUntil = (retention: number, stabilityDays: number): number =>
  (stabilityDays * (retention ** (1 / DECAY) - 1)) / FACTOR;
