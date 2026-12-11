/**
 * 사이트가 지원하는 언어. 언어를 더하려면 여기에 값을 더하고,
 * 컴파일 에러가 나는 곳(각 기능의 문구 묶음)을 채우면 됩니다.
 */
export enum Locale {
  Ko = 'ko',
  En = 'en',
}

export const locales: readonly Locale[] = Object.values(Locale);

/** 브라우저 언어가 지원 목록에 없을 때 보여줄 언어 */
export const FALLBACK_LOCALE = Locale.En;

/** 언어 선택 메뉴에 그 언어 자신의 이름으로 보여줍니다. */
export const localeNames: Record<Locale, string> = {
  [Locale.Ko]: '한국어',
  [Locale.En]: 'English',
};

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** 그 언어 랜딩 페이지의 경로 */
export const localePath = (locale: Locale): string => `/${locale}/`;

/** `{name}` 자리를 값으로 바꿉니다. 브라우저 스크립트에서도 같은 규칙을 씁니다. */
export const formatMessage = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));

/** 사용자가 고른 언어를 기억하는 localStorage 키 */
export const LOCALE_STORAGE_KEY = 'vocat-locale';
