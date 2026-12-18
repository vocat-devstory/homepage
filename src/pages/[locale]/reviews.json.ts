import { locales, type Locale } from '@core/i18n/locale';
import { reviewsByLocale } from '@features/landing/data/reviews';
import { INITIAL_ROWS, splitRows, toCardData } from '@features/landing/presentation/review-rows';
import type { APIRoute } from 'astro';

/** 리뷰 벽에서 처음 그린 줄 다음부터의 줄. 화면이 끝에 가까워지면 브라우저가 불러갑니다. */
export function getStaticPaths() {
  return locales.map((locale) => ({ params: { locale } }));
}

export const GET: APIRoute = ({ params }) => {
  const rows = splitRows(reviewsByLocale[params.locale as Locale].map(toCardData)).slice(INITIAL_ROWS);
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json' } });
};
