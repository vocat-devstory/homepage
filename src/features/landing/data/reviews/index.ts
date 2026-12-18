import { Locale } from '@core/i18n/locale';
import type { Review } from '../../domain/review';
import { enReviews } from './en';
import { esReviews } from './es';
import { idReviews } from './id';
import { koReviews } from './ko';
import { ptReviews } from './pt';
import { ruReviews } from './ru';
import { thReviews } from './th';
import { trReviews } from './tr';
import { ukReviews } from './uk';
import { viReviews } from './vi';
import { zhHansReviews } from './zh-hans';
import { zhHantReviews } from './zh-hant';

/**
 * 출처: store_manager/data/review/vocat 의 app_store_reviews.json, play_store_reviews.json.
 * 그 언어로 쓴 별점 5점 리뷰 가운데 칭찬만 담은 리뷰를 골랐습니다. 앞에 둔 리뷰가 먼저 보입니다.
 * 리뷰가 많은 언어(한국어, 영어, 러시아어, 베트남어, 스페인어)는 요청, 불만이 섞인 리뷰를 아예 뺐고,
 * 나머지 언어는 기능 요청 부분만 "…"로 줄였습니다. 버그, 불만이 섞인 리뷰는 어느 언어든 뺐습니다.
 * 자동 채우기(단어를 넣으면 뜻이 채워지는 기능)를 말하는 리뷰도 뺐습니다.
 */
export const reviewsByLocale: Record<Locale, readonly Review[]> = {
  [Locale.Ko]: koReviews,
  [Locale.En]: enReviews,
  [Locale.Ru]: ruReviews,
  [Locale.Vi]: viReviews,
  [Locale.Es]: esReviews,
  [Locale.ZhHant]: zhHantReviews,
  [Locale.Uk]: ukReviews,
  [Locale.Id]: idReviews,
  [Locale.Tr]: trReviews,
  [Locale.Pt]: ptReviews,
  [Locale.ZhHans]: zhHansReviews,
  [Locale.Th]: thReviews,
};
