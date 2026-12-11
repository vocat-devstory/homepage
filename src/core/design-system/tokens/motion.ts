/**
 * 모션. 홈페이지의 모든 시각 변화는 기본으로 애니메이션됩니다(global.css의 transition 기본값).
 * CSS 변수 `--motion-duration-<값>`, `--motion-easing-<값>`.
 * 사용자가 동작 줄이기(prefers-reduced-motion)를 켜면 모든 duration이 0이 됩니다.
 */
export enum Duration {
  Fast = 'fast',
  Base = 'base',
  Slow = 'slow',
}

export const durations: Record<Duration, string> = {
  [Duration.Fast]: '150ms',
  [Duration.Base]: '300ms',
  [Duration.Slow]: '500ms',
};

export enum Easing {
  Standard = 'standard',
}

export const easings: Record<Easing, string> = {
  [Easing.Standard]: 'cubic-bezier(0.2, 0, 0, 1)',
};
