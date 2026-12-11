/** 그림자. CSS 변수 `--shadow-<값>`. 값은 앱 styles.dart를 따릅니다. */
export enum Shadow {
  /** downShadow */
  Down = 'down',
  /** upShadow */
  Up = 'up',
  /** selectButtonShadow */
  Soft = 'soft',
}

export const shadows: Record<Shadow, string> = {
  [Shadow.Down]: '0 3px 8px rgb(0 0 0 / 0.12), 0 3px 1px rgb(0 0 0 / 0.04)',
  [Shadow.Up]: '0 -3px 8px rgb(0 0 0 / 0.12), 0 -3px 1px rgb(0 0 0 / 0.04)',
  [Shadow.Soft]: '0 4px 12px rgb(10 10 8 / 0.02)',
};
