import { Palette, withAlpha } from './palette';

export enum ThemeMode {
  Light = 'light',
  Dark = 'dark',
}

/**
 * 테마에 따라 바뀌는 시맨틱 색.
 * 이름은 앱의 `Style`(app/lib/src/app/theme/base/style.dart)과 맞춥니다.
 * CSS 변수 `--color-<값>`으로 나갑니다.
 */
export enum ColorRole {
  /** 배경 */
  Primary = 'primary',
  /** 배경 위 글자·테두리 */
  OnPrimary = 'on-primary',
  Accent = 'accent',
  Success = 'success',
  Info = 'info',
  Unmark = 'unmark',
  Hint = 'hint',
  Divider = 'divider',
  SectionDivider = 'section-divider',
  Disabled = 'disabled',
}

/** 테마 매핑. 라이트는 앱 Nero 화이트(nero_white.dart), 다크는 앱 Nell 블랙(nell_black.dart)을 따릅니다. */
export const colorScheme: Record<ThemeMode, Record<ColorRole, string>> = {
  [ThemeMode.Light]: {
    [ColorRole.Primary]: Palette.white,
    [ColorRole.OnPrimary]: Palette.darkBlue,
    [ColorRole.Accent]: Palette.pink,
    [ColorRole.Success]: Palette.blue,
    [ColorRole.Info]: Palette.indigo,
    [ColorRole.Unmark]: withAlpha(Palette.darkBlue, 0.6),
    [ColorRole.Hint]: Palette.gray500,
    [ColorRole.Divider]: Palette.gray200,
    [ColorRole.SectionDivider]: withAlpha(Palette.gray600, 0.05),
    [ColorRole.Disabled]: Palette.gray400,
  },
  [ThemeMode.Dark]: {
    [ColorRole.Primary]: Palette.black500,
    [ColorRole.OnPrimary]: Palette.ivory,
    [ColorRole.Accent]: Palette.yellow,
    [ColorRole.Success]: Palette.green,
    [ColorRole.Info]: Palette.indigo,
    [ColorRole.Unmark]: withAlpha(Palette.ivory, 0.8),
    [ColorRole.Hint]: Palette.gray500,
    [ColorRole.Divider]: Palette.gray800,
    [ColorRole.SectionDivider]: withAlpha(Palette.black900, 0.125),
    [ColorRole.Disabled]: Palette.gray800,
  },
};

/** 테마와 무관한 구독 등급 색. CSS 변수 `--color-<값>`으로 나갑니다. */
export enum BrandColor {
  PremiumLight = 'premium-light',
  PremiumDark = 'premium-dark',
  PremiumStar = 'premium-star',
  ProLight = 'pro-light',
  ProDark = 'pro-dark',
  ProStar = 'pro-star',
  NormalStar = 'normal-star',
  OnPremium = 'on-premium',
  OnPro = 'on-pro',
}

export const brandColors: Record<BrandColor, string> = {
  [BrandColor.PremiumLight]: Palette.premiumLight,
  [BrandColor.PremiumDark]: Palette.premiumDark,
  [BrandColor.PremiumStar]: Palette.premiumStar,
  [BrandColor.ProLight]: Palette.proLight,
  [BrandColor.ProDark]: Palette.proDark,
  [BrandColor.ProStar]: Palette.proStar,
  [BrandColor.NormalStar]: Palette.normalStar,
  [BrandColor.OnPremium]: Palette.white,
  [BrandColor.OnPro]: Palette.white,
};

/** 구독 CTA용 그라디언트. 앱 styles.dart의 premiumGradient2, proGradient2와 같습니다. CSS 변수 `--gradient-<값>`. */
export enum Gradient {
  Premium = 'premium',
  Pro = 'pro',
}

export const gradients: Record<Gradient, string> = {
  [Gradient.Premium]: `linear-gradient(90deg, ${Palette.premiumDark}, ${Palette.premiumLight})`,
  [Gradient.Pro]: `linear-gradient(90deg, ${Palette.proDark} 45%, ${Palette.proLight} 100%)`,
};
