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

/** 이름에서 앞부분만 남길 비율. 나머지는 가립니다. */
const AUTHOR_VISIBLE_RATIO = 0.5;
const AUTHOR_MASK = '*';

/** 화면에 보여줄 이름: 앞 절반(최소 한 글자)만 남기고 나머지 글자를 `*`로 가립니다. */
export function maskAuthor(author: string): string {
  const chars = Array.from(new Intl.Segmenter().segment(author), ({ segment }) => segment);
  const visible = Math.max(1, Math.floor(chars.length * AUTHOR_VISIBLE_RATIO));
  return chars.slice(0, visible).join('') + AUTHOR_MASK.repeat(chars.length - visible);
}
