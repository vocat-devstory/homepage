/** 4px 단위 간격. CSS 변수 `--space-<단계>`. 단계 4(16px)는 앱의 sidePadding과 같습니다. */
export const space = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
} as const;

export type SpaceStep = keyof typeof space;
