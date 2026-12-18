import type { Store } from '@core/config/external-links';

/** 스토어에 실제로 남은 사용자 리뷰. 리뷰가 적은 언어만 기능 요청 부분을 "…"로 줄였고, 나머지는 원문 그대로입니다. */
export interface Review {
  store: Store;
  /** 화면에 보여줄 이름. 실명으로 보이는 이름은 성을 줄여 둡니다. */
  author: string;
  /** App Store 리뷰에만 있습니다. */
  title?: string;
  body: string;
  /** YYYY-MM-DD */
  date: string;
}
