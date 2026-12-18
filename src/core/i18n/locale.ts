/**
 * 사이트가 지원하는 언어. 값은 주소 경로(`/<값>/`)에 씁니다.
 * 언어를 더하려면 여기에 값을 더하고, 컴파일 에러가 나는 곳(각 기능의 문구 묶음)을 채우면 됩니다.
 * 순서는 언어 메뉴에 보여주는 순서이고, 원어 칭찬 리뷰가 많은 언어부터 놓았습니다.
 */
export enum Locale {
  Ko = 'ko',
  En = 'en',
  Ru = 'ru',
  Vi = 'vi',
  Es = 'es',
  ZhHant = 'zh-hant',
  Uk = 'uk',
  Id = 'id',
  Tr = 'tr',
  Pt = 'pt',
  ZhHans = 'zh-hans',
  Th = 'th',
}

export const locales: readonly Locale[] = Object.values(Locale);

/** 브라우저 언어가 지원 목록에 없을 때 보여줄 언어 */
export const FALLBACK_LOCALE = Locale.En;

/** 언어 선택 메뉴에 그 언어 자신의 이름으로 보여줍니다. */
export const localeNames: Record<Locale, string> = {
  [Locale.Ko]: '한국어',
  [Locale.En]: 'English',
  [Locale.Ru]: 'Русский',
  [Locale.Vi]: 'Tiếng Việt',
  [Locale.Es]: 'Español',
  [Locale.ZhHant]: '繁體中文',
  [Locale.Uk]: 'Українська',
  [Locale.Id]: 'Bahasa Indonesia',
  [Locale.Tr]: 'Türkçe',
  [Locale.Pt]: 'Português',
  [Locale.ZhHans]: '简体中文',
  [Locale.Th]: 'ไทย',
};

/** html lang, hreflang에 쓰는 BCP 47 언어 태그 */
export const localeTags: Record<Locale, string> = {
  [Locale.Ko]: 'ko',
  [Locale.En]: 'en',
  [Locale.Ru]: 'ru',
  [Locale.Vi]: 'vi',
  [Locale.Es]: 'es',
  [Locale.ZhHant]: 'zh-Hant',
  [Locale.Uk]: 'uk',
  [Locale.Id]: 'id',
  [Locale.Tr]: 'tr',
  [Locale.Pt]: 'pt',
  [Locale.ZhHans]: 'zh-Hans',
  [Locale.Th]: 'th',
};

/** 공유 미리보기(og:locale)에 쓰는 언어_지역 태그. 지역은 그 언어 문구를 맞춘 곳입니다. */
export const ogLocales: Record<Locale, string> = {
  [Locale.Ko]: 'ko_KR',
  [Locale.En]: 'en_US',
  [Locale.Ru]: 'ru_RU',
  [Locale.Vi]: 'vi_VN',
  [Locale.Es]: 'es_ES',
  [Locale.ZhHant]: 'zh_TW',
  [Locale.Uk]: 'uk_UA',
  [Locale.Id]: 'id_ID',
  [Locale.Tr]: 'tr_TR',
  [Locale.Pt]: 'pt_BR',
  [Locale.ZhHans]: 'zh_CN',
  [Locale.Th]: 'th_TH',
};

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** 번체를 쓰는 중국어 지역. 그 밖의 중국어는 간체로 봅니다. */
const TRADITIONAL_CHINESE_REGIONS = ['tw', 'hk', 'mo'];

/** 브라우저 언어 태그(예: zh-TW, pt-BR)를 사이트 언어로 바꿉니다. 지원하지 않으면 undefined입니다. */
export const matchLocale = (tag: string): Locale | undefined => {
  const [language, ...rest] = tag.toLowerCase().split('-');
  if (language === 'zh') {
    const traditional = rest.includes('hant') || rest.some((part) => TRADITIONAL_CHINESE_REGIONS.includes(part));
    return traditional ? Locale.ZhHant : Locale.ZhHans;
  }
  return isLocale(language) ? language : undefined;
};

/** 그 언어 랜딩 페이지의 경로 */
export const localePath = (locale: Locale): string => `/${locale}/`;

/** `{name}` 자리를 값으로 바꿉니다. 브라우저 스크립트에서도 같은 규칙을 씁니다. */
export const formatMessage = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));

/** 사용자가 고른 언어를 기억하는 localStorage 키 */
export const LOCALE_STORAGE_KEY = 'vocat-locale';
