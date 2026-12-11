/** 페이지 레이아웃. CSS 변수 `--layout-<값>`. */
export enum LayoutToken {
  ContainerMax = 'container-max',
  Gutter = 'gutter',
}

export const layout: Record<LayoutToken, string> = {
  [LayoutToken.ContainerMax]: '1120px',
  [LayoutToken.Gutter]: 'clamp(16px, 4vw, 32px)',
};
