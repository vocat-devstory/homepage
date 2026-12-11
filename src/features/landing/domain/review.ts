import type { Store } from '@core/config/external-links';
import type { Locale } from '@core/i18n/locale';

/** 스토어에 실제로 남은 사용자 리뷰. 본문은 고치지 않고 그대로 둡니다. */
export interface Review {
  store: Store;
  /** 화면에 보여줄 이름. 실명으로 보이는 이름은 성을 줄여 둡니다. */
  author: string;
  /** App Store 리뷰에만 있습니다. */
  title?: string;
  body: string;
  /** 리뷰를 쓴 언어. 같은 언어 페이지에 보여줍니다. */
  locale: Locale;
  /** YYYY-MM-DD */
  date: string;
}

/** 두 스토어 리뷰 전체를 합친 숫자 */
export interface ReviewSummary {
  count: number;
  averageRating: number;
  /** 집계한 날 (YYYY-MM-DD) */
  asOf: string;
}
