/** 페이지 레이아웃. CSS 변수 `--layout-<값>`. */
export enum LayoutToken {
  ContainerMax = 'container-max',
  Gutter = 'gutter',
  /** 위에 붙어 있는 사이트 헤더의 높이. 화면에 붙는(sticky) 섹션이 이만큼 비워 둡니다. */
  HeaderHeight = 'header-height',
}

export const layout: Record<LayoutToken, string> = {
  [LayoutToken.ContainerMax]: '1120px',
  [LayoutToken.Gutter]: 'clamp(16px, 4vw, 32px)',
  [LayoutToken.HeaderHeight]: '72px',
};
