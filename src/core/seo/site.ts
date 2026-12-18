/**
 * 검색 엔진과 공유 미리보기에 내보내는 사이트 주소들.
 * 경로는 src/pages의 같은 이름 파일이 만드는 경로와 같아야 합니다.
 */
import type { AppIconSize } from '@core/brand/brand-image-sizes';
import { SITE_URL } from '@core/config/external-links';
import { type Locale, localePath, locales, localeTags } from '@core/i18n/locale';

export const absoluteUrl = (path: string): string => new URL(path, SITE_URL).href;

/** 첫 주소(/). 언어를 골라 보내는 페이지라 hreflang x-default로 씁니다. */
export const ROOT_PATH = '/';

export const sitePaths = {
  favicon: '/favicon.svg',
  manifest: '/site.webmanifest',
  sitemap: '/sitemap.xml',
} as const;

/** src/pages/og/[locale].png.ts가 만드는 언어별 공유 미리보기 이미지 경로 */
export const ogImagePath = (locale: Locale): string => `/og/${locale}.png`;

/** src/pages/icons/[size].png.ts가 만드는 앱 아이콘 경로 */
export const appIconPath = (size: AppIconSize): string => `/icons/${size}.png`;

export interface AlternateLink {
  hreflang: string;
  href: string;
}

/** 언어별 랜딩 페이지 묶음. 검색에 내보내는 페이지는 모두 이 묶음에 들고, 서로를 hreflang으로 가리킵니다. */
export const localeAlternates = (): AlternateLink[] => [
  ...locales.map((locale) => ({ hreflang: localeTags[locale], href: absoluteUrl(localePath(locale)) })),
  { hreflang: 'x-default', href: absoluteUrl(ROOT_PATH) },
];

/** 검색에 내보내는 페이지 경로 */
export const indexablePaths = (): string[] => [ROOT_PATH, ...locales.map(localePath)];
