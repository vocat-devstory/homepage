export const fontFamily =
  "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif";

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
  [TextStyle.Hero]: { size: 'clamp(44px, 8.4vw, 116px)', lineHeight: 1.04, weight: FontWeight.ExtraBold, letterSpacing: '-0.045em' },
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
