import { LOCALE_STORAGE_KEY } from '@core/i18n/locale';

/** 언어 링크(`data-locale-link`)에 붙는 속성. 값은 그 링크의 Locale입니다. */
export const LOCALE_LINK_ATTRIBUTE = 'data-locale-link';

/**
 * 사용자가 고른 언어를 기억해서, 다음에 첫 주소(/)로 들어와도 그 언어로 보냅니다.
 * 모듈은 한 번만 실행되므로 언어 링크가 여러 곳에 있어도 한 번만 붙습니다.
 */
document.addEventListener('click', (event) => {
  const link = (event.target as Element | null)?.closest(`[${LOCALE_LINK_ATTRIBUTE}]`);
  const locale = link?.getAttribute(LOCALE_LINK_ATTRIBUTE);
  if (locale) localStorage.setItem(LOCALE_STORAGE_KEY, locale);
});
