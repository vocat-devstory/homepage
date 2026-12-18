import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOgImage } from '@core/brand/brand-images';
import { type Locale, locales } from '@core/i18n/locale';
import { appScreenFilePath } from '@features/landing/data/app-screens';
import { SHARE_PREVIEW_SCREEN } from '@features/landing/domain/app-screen';
import { landingMessages } from '@features/landing/i18n';

export const getStaticPaths = (() => locales.map((locale) => ({ params: { locale }, props: { locale } }))) satisfies GetStaticPaths;

/** 언어별 공유 미리보기. 랜딩 첫 화면의 제목과 소개, 그 언어로 찍은 앱 화면을 씁니다. */
export const GET: APIRoute<{ locale: Locale }> = async ({ props: { locale } }) => {
  const { hero } = landingMessages[locale];
  const image = await renderOgImage({
    locale,
    titleLines: hero.titleLines,
    lead: hero.lead,
    screenFile: appScreenFilePath(locale, SHARE_PREVIEW_SCREEN),
  });
  return new Response(image, { headers: { 'Content-Type': 'image/png' } });
};
