import { Locale } from '@core/i18n/locale';

const PRETENDARD = "'Pretendard Variable', Pretendard";
const SYSTEM_FALLBACK = '-apple-system, BlinkMacSystemFont, system-ui, sans-serif';

export const fontFamily = `${PRETENDARD}, ${SYSTEM_FALLBACK}`;

/**
 * Pretendard로 못 그리는 언어의 글꼴(BaseLayout이 불러오는 @fontsource-variable 글꼴).
 * 중국어는 Pretendard의 한자가 한국 자형이라 중국어 글꼴을 앞에 두고, 태국어는 Pretendard에 없는 글자만 채웁니다.
 */
export const localeFontFamilies: Partial<Record<Locale, string>> = {
  [Locale.ZhHant]: `'Noto Sans TC Variable', ${fontFamily}`,
  [Locale.ZhHans]: `'Noto Sans SC Variable', ${fontFamily}`,
  [Locale.Th]: `${PRETENDARD}, 'Noto Sans Thai Variable', ${SYSTEM_FALLBACK}`,
};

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
