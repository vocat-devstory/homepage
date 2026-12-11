/**
 * 원시 팔레트.
 * 값은 앱의 `app/lib/src/app/theme/res/palette.dart`를 따릅니다. 앱 값이 바뀌면 여기도 함께 바꿉니다.
 * 컴포넌트는 이 값을 직접 쓰지 말고 `theme.ts`의 ColorRole(CSS 변수)을 씁니다.
 */
export const Palette = {
  darkBlue: '#242B32',
  blue: '#2F80ED',
  cyan: '#90FCDC',
  pink: '#EC5987',
  orange: '#EFB26D',
  ember: '#FBE34D',
  violet: '#CCCFFF',
  /** 앱에서 neroWhiteInfo 등에 쓰는 값 */
  indigo: '#877CFF',
  /** 앱 nellBlackOnPrimary */
  ivory: '#FEFBF8',
  /** 앱 nellBlackAccent */
  yellow: '#ECD610',
  /** 앱 nellBlackSuccess */
  green: '#25C2A0',

  white: '#F9F9F9',

  gray100: '#EBEBEB',
  gray200: '#D7D7D7',
  gray300: '#C4C4C4',
  gray400: '#B0B0B0',
  gray500: '#9C9C9C',
  gray600: '#7E7E7E',
  gray700: '#616161',
  gray800: '#434343',
  gray900: '#343434',

  black100: '#56564C',
  black200: '#494940',
  black300: '#3B3B34',
  black400: '#2E2E28',
  black500: '#20201C',
  black600: '#1A1A16',
  black700: '#131311',
  black800: '#0D0D0B',
  black900: '#0A0A08',

  premiumLight: '#B7A1FA',
  premiumDark: '#5A33E5',
  premiumStar: '#7752FF',
  proLight: '#F5DB7E',
  proDark: '#BD943C',
  proStar: '#FFBF00',
  normalStar: '#FF63D1',
} as const;

export type PaletteKey = keyof typeof Palette;

/** `#RRGGBB`에 투명도를 적용한 `rgb()` 문자열을 만듭니다. (앱의 `withValues(alpha:)`에 해당) */
export function withAlpha(hex: string, alpha: number): string {
  const value = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
  return `rgb(${r} ${g} ${b} / ${alpha})`;
}
