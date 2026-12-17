/**
 * 원시 팔레트. 홈페이지는 앱과 따로, 흑백과 형광펜 하나로 갑니다.
 * 컴포넌트는 이 값을 직접 쓰지 말고 `theme.ts`의 ColorRole(CSS 변수)을 씁니다.
 */
export const Palette = {
  /** 종이 */
  paper: '#FFFFFF',
  /** 글자. 순수한 검정보다 살짝 푸른 먹색 */
  ink: '#111316',
  /** 순수한 검정. 앱 화면 사진 속 다이내믹 아일랜드와 맞출 때만 씁니다. */
  black: '#000000',
  /** 형광펜. 글자색으로 쓰지 않고, 먹색 글자 뒤에 칠합니다. */
  highlighter: '#D6FF3D',

  gray50: '#F3F4F5',
  gray100: '#E4E6E9',
  gray300: '#C4C7CC',
  gray500: '#8A8F98',
  gray600: '#5B6068',
  gray700: '#3A3F47',
  /** 다크 테마. 앱 Nell 블랙 테마(palette.dart의 nellBlack*)와 같은 값입니다. */
  nellBlackPrimary: '#20201C',
  nellBlackOnPrimary: '#FEFBF8',
  nellBlackAccent: '#ECD610',
  nellBlackSuccess: '#25C2A0',
  nellBlackInfo: '#877CFF',
  /** Nell 블랙 바탕에서 살짝 떠 있는 면(카드, 데모 무대) */
  nellBlackSurface: '#2B2B26',
  /** 앱 palette.dart의 gray500, gray800. Nell 블랙 테마의 힌트·구분선 색입니다. */
  nellBlackHint: '#9C9C9C',
  nellBlackDivider: '#434343',

  green: '#1F8A4C',
  indigo: '#5B63D3',

  /** 앱 구독 등급 색. 앱 styles.dart와 같습니다. */
  premiumLight: '#B7A1FA',
  premiumDark: '#5A33E5',
  premiumStar: '#7752FF',
  proLight: '#F5DB7E',
  proDark: '#BD943C',
  proStar: '#FFBF00',
  normalStar: '#FF63D1',
} as const;

export type PaletteKey = keyof typeof Palette;
