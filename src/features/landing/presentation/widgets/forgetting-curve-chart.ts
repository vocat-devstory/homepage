/** 망각곡선 그래프의 좌표계. 마크업(서버)과 애니메이션 스크립트(브라우저)가 함께 씁니다. */

/** SVG viewBox 크기. 실제 크기에 맞춰 늘어나므로 비율만 의미가 있습니다. */
export const CURVE_VIEWBOX = { width: 1000, height: 400 } as const;

/** 그래프가 보여주는 기간(일) */
export const CURVE_DAYS = 30;

/** 그래프 맨 아래에 해당하는 기억률. 이보다 낮으면 그래프 밖으로 내려갑니다. */
const RETENTION_FLOOR = 0.35;

/** 기억률 1이 놓이는 높이(위에서부터 비율). 위쪽에 캐릭터가 앉을 자리를 남깁니다. */
const TOP_INSET = 0.16;

/** 1보다 작으면 기억률이 높은 쪽(복습 구간)을 세로로 넓혀 보여줍니다. */
const DEPTH_EXPONENT = 0.55;

export const curveX = (day: number): number => (day / CURVE_DAYS) * CURVE_VIEWBOX.width;

export const curveY = (retention: number): number => {
  const depth = Math.max(0, (1 - retention) / (1 - RETENTION_FLOOR)) ** DEPTH_EXPONENT;
  return (TOP_INSET + depth * (1 - TOP_INSET)) * CURVE_VIEWBOX.height;
};
