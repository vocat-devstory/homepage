import { THEME_ATTRIBUTE, THEME_HANDOFF_KEY } from '@core/design-system/theme/theme-preference';

/** 언어 링크에 붙는 속성 */
export const LOCALE_LINK_ATTRIBUTE = 'data-locale-link';

/**
 * 언어 링크를 누르면 지금 테마를 다음 페이지로 넘겨, 언어를 바꿔도 테마가 기기 테마로 돌아가지 않게 합니다.
 * 모듈은 한 번만 실행되므로 언어 링크가 여러 곳에 있어도 한 번만 붙습니다.
 */
document.addEventListener('click', (event) => {
  if (!(event.target as Element | null)?.closest(`[${LOCALE_LINK_ATTRIBUTE}]`)) return;
  const theme = document.documentElement.getAttribute(THEME_ATTRIBUTE);
  if (theme) sessionStorage.setItem(THEME_HANDOFF_KEY, theme);
});
