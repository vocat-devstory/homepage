/** 테마를 지정하는 HTML 속성. 테마 전환 스크립트와 CSS 생성기가 함께 씁니다. */
export const THEME_ATTRIBUTE = 'data-theme';

/**
 * 언어를 바꿀 때 지금 테마를 다음 페이지로 한 번만 넘기는 sessionStorage 키.
 * 다음 페이지가 읽자마자 지우므로 선택이 저장되어 남지는 않습니다.
 */
export const THEME_HANDOFF_KEY = 'vocat-theme-handoff';
