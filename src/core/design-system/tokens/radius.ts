/** 모서리 반경. CSS 변수 `--radius-<값>`. 값은 앱 dimens를 따릅니다. */
export enum Radius {
  /** ButtonSize.radius */
  Sm = 'sm',
  /** buttonRadius, selectChipBorderRadius */
  Md = 'md',
  /** cardBorderRadius(sidePadding), quizButtonRadius */
  Lg = 'lg',
  Full = 'full',
}

export const radii: Record<Radius, string> = {
  [Radius.Sm]: '4px',
  [Radius.Md]: '8px',
  [Radius.Lg]: '16px',
  [Radius.Full]: '9999px',
};
