import { Palette } from './palette';

export enum ThemeMode {
  Light = 'light',
  Dark = 'dark',
}

/**
 * 테마에 따라 바뀌는 시맨틱 색. CSS 변수 `--color-<값>`으로 나갑니다.
 * 이름은 앱의 `Style`에서 왔지만 값은 홈페이지 팔레트(흑백 + 형광펜)를 씁니다.
 */
export enum ColorRole {
  /** 배경 */
  Primary = 'primary',
  /** 배경 위 글자·테두리 */
  OnPrimary = 'on-primary',
  /** 배경과 살짝 다른 면(데모 무대, 카드) */
  Surface = 'surface',
  /** 형광펜 자국 */
  Highlight = 'highlight',
  /** 형광펜 위 글자 */
  OnHighlight = 'on-highlight',
  Accent = 'accent',
  Success = 'success',
  Info = 'info',
  Unmark = 'unmark',
  Hint = 'hint',
  Divider = 'divider',
  SectionDivider = 'section-divider',
  Disabled = 'disabled',
}

export const colorScheme: Record<ThemeMode, Record<ColorRole, string>> = {
  [ThemeMode.Light]: {
    [ColorRole.Primary]: Palette.paper,
    [ColorRole.OnPrimary]: Palette.ink,
    [ColorRole.Surface]: Palette.gray50,
    [ColorRole.Highlight]: Palette.highlighter,
    [ColorRole.OnHighlight]: Palette.ink,
    [ColorRole.Accent]: Palette.ink,
    [ColorRole.Success]: Palette.green,
    [ColorRole.Info]: Palette.indigo,
    [ColorRole.Unmark]: Palette.gray600,
    [ColorRole.Hint]: Palette.gray500,
    [ColorRole.Divider]: Palette.gray100,
    [ColorRole.SectionDivider]: Palette.gray50,
    [ColorRole.Disabled]: Palette.gray300,
  },
  /** 앱 Nell 블랙 테마. 형광펜만 홈페이지 것을 그대로 씁니다. */
  [ThemeMode.Dark]: {
    [ColorRole.Primary]: Palette.nellBlackPrimary,
    [ColorRole.OnPrimary]: Palette.nellBlackOnPrimary,
    [ColorRole.Surface]: Palette.nellBlackSurface,
    [ColorRole.Highlight]: Palette.highlighter,
    [ColorRole.OnHighlight]: Palette.ink,
    [ColorRole.Accent]: Palette.nellBlackAccent,
    [ColorRole.Success]: Palette.nellBlackSuccess,
    [ColorRole.Info]: Palette.nellBlackInfo,
    [ColorRole.Unmark]: `color-mix(in srgb, ${Palette.nellBlackOnPrimary} 80%, transparent)`,
    [ColorRole.Hint]: Palette.nellBlackHint,
    [ColorRole.Divider]: Palette.nellBlackDivider,
    [ColorRole.SectionDivider]: Palette.nellBlackSurface,
    [ColorRole.Disabled]: Palette.nellBlackDivider,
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
  /** 앱 화면을 끼우는 폰 몸체와 그 테두리 */
  DeviceBody = 'device-body',
  DeviceEdge = 'device-edge',
  DeviceIsland = 'device-island',
}

export const brandColors: Record<BrandColor, string> = {
  [BrandColor.PremiumLight]: Palette.premiumLight,
  [BrandColor.PremiumDark]: Palette.premiumDark,
  [BrandColor.PremiumStar]: Palette.premiumStar,
  [BrandColor.ProLight]: Palette.proLight,
  [BrandColor.ProDark]: Palette.proDark,
  [BrandColor.ProStar]: Palette.proStar,
  [BrandColor.NormalStar]: Palette.normalStar,
  [BrandColor.OnPremium]: Palette.paper,
  [BrandColor.OnPro]: Palette.paper,
  [BrandColor.DeviceBody]: Palette.ink,
  [BrandColor.DeviceEdge]: Palette.gray700,
  [BrandColor.DeviceIsland]: Palette.black,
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
