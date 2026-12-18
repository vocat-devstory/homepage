import { Locale } from '@core/i18n/locale';

const PRETENDARD = "'Pretendard Variable', Pretendard";
const SYSTEM_FALLBACK = '-apple-system, BlinkMacSystemFont, system-ui, sans-serif';

export const fontFamily = `${PRETENDARD}, ${SYSTEM_FALLBACK}`;

/** Pretendard로 못 그리는 언어의 글꼴(BaseLayout이 불러오는 @fontsource-variable 글꼴). 값은 CSS 글꼴 이름입니다. */
export enum LocaleFont {
  NotoSansSC = 'Noto Sans SC Variable',
  NotoSansTC = 'Noto Sans TC Variable',
  NotoSansThai = 'Noto Sans Thai Variable',
}

export interface LocaleFontSpec {
  font: LocaleFont;
  /** Pretendard보다 앞에 둘지. 뒤에 두면 Pretendard에 없는 글자만 채웁니다. */
  beforePretendard: boolean;
}

/**
 * 언어별로 더하는 글꼴. 웹 페이지와 빌드할 때 그리는 공유 미리보기 이미지가 함께 씁니다.
 * 중국어는 Pretendard의 한자가 한국 자형이라 중국어 글꼴을 앞에 두고, 태국어는 Pretendard에 없는 글자만 채웁니다.
 */
export const localeFonts: Partial<Record<Locale, LocaleFontSpec>> = {
  [Locale.ZhHant]: { font: LocaleFont.NotoSansTC, beforePretendard: true },
  [Locale.ZhHans]: { font: LocaleFont.NotoSansSC, beforePretendard: true },
  [Locale.Th]: { font: LocaleFont.NotoSansThai, beforePretendard: false },
};

export const localeFontFamilies = Object.fromEntries(
  Object.entries(localeFonts).map(([locale, { font, beforePretendard }]) => [
    locale,
    beforePretendard ? `'${font}', ${fontFamily}` : `${PRETENDARD}, '${font}', ${SYSTEM_FALLBACK}`,
  ]),
) as Partial<Record<Locale, string>>;

export enum FontWeight {
  Regular = 400,
  Medium = 500,
  SemiBold = 600,
  Bold = 700,
  ExtraBold = 800,
}

/** 웹용 글자 스케일. 클래스 `.text-<값>`으로 나갑니다(`textClass()` 사용). */
export enum TextStyle {
  /** 랜딩 첫 화면 헤드라인처럼 페이지에 하나만 쓰는 가장 큰 글자 */
  Hero = 'hero',
  Display = 'display',
  H1 = 'h1',
  H2 = 'h2',
  H3 = 'h3',
  H4 = 'h4',
  BodyLarge = 'body-lg',
  Body = 'body',
  Caption = 'caption',
}

export interface TextStyleSpec {
  /** px 또는 clamp() */
  size: string;
  lineHeight: number;
  weight: FontWeight;
  letterSpacing: string;
}

export const textStyles: Record<TextStyle, TextStyleSpec> = {
  [TextStyle.Hero]: { size: 'clamp(44px, 5.8vw, 88px)', lineHeight: 1.06, weight: FontWeight.ExtraBold, letterSpacing: '-0.035em' },
  [TextStyle.Display]: { size: 'clamp(40px, 6vw, 64px)', lineHeight: 1.2, weight: FontWeight.ExtraBold, letterSpacing: '-0.03em' },
  [TextStyle.H1]: { size: 'clamp(32px, 4.5vw, 48px)', lineHeight: 1.25, weight: FontWeight.Bold, letterSpacing: '-0.025em' },
  [TextStyle.H2]: { size: 'clamp(26px, 3.5vw, 36px)', lineHeight: 1.3, weight: FontWeight.Bold, letterSpacing: '-0.02em' },
  [TextStyle.H3]: { size: '24px', lineHeight: 1.35, weight: FontWeight.Bold, letterSpacing: '-0.015em' },
  [TextStyle.H4]: { size: '20px', lineHeight: 1.4, weight: FontWeight.SemiBold, letterSpacing: '-0.01em' },
  [TextStyle.BodyLarge]: { size: '18px', lineHeight: 1.6, weight: FontWeight.Regular, letterSpacing: '-0.005em' },
  [TextStyle.Body]: { size: '16px', lineHeight: 1.6, weight: FontWeight.Regular, letterSpacing: '0' },
  [TextStyle.Caption]: { size: '14px', lineHeight: 1.5, weight: FontWeight.Regular, letterSpacing: '0' },
};

export const textClass = (style: TextStyle): string => `text-${style}`;
