import { Locale } from '@core/i18n/locale';
import type { ImageMetadata } from 'astro';
import notoSans400Cyrillic from '../../../assets/app-ui/fonts/NotoSans-400-Regular-cyrillic.woff2?url';
import notoSans400LatinExt from '../../../assets/app-ui/fonts/NotoSans-400-Regular-latin-ext.woff2?url';
import notoSans400 from '../../../assets/app-ui/fonts/NotoSans-400-Regular-latin.woff2?url';
import notoSans500Cyrillic from '../../../assets/app-ui/fonts/NotoSans-500-Medium-cyrillic.woff2?url';
import notoSans500LatinExt from '../../../assets/app-ui/fonts/NotoSans-500-Medium-latin-ext.woff2?url';
import notoSans500 from '../../../assets/app-ui/fonts/NotoSans-500-Medium-latin.woff2?url';
import notoSansKr400 from '../../../assets/app-ui/fonts/NotoSansKR-400-Regular-Hestia.woff2?url';
import notoSansKr500 from '../../../assets/app-ui/fonts/NotoSansKR-500-Medium-Hestia.woff2?url';
import arrowLeft from '../../../assets/app-ui/icons/arrow_left.png';
import arrowRight from '../../../assets/app-ui/icons/arrow_right.png';
import close from '../../../assets/app-ui/icons/close.png';
import enter from '../../../assets/app-ui/icons/enter.png';
import eyeOff from '../../../assets/app-ui/icons/eye_off.png';
import eyeOn from '../../../assets/app-ui/icons/eye_on.png';
import o from '../../../assets/app-ui/icons/o.png';
import pause from '../../../assets/app-ui/icons/pause.png';
import pawFill from '../../../assets/app-ui/icons/paw-fill.png';
import play from '../../../assets/app-ui/icons/play.png';
import refresh from '../../../assets/app-ui/icons/refresh.png';
import speak from '../../../assets/app-ui/icons/speak.png';
import x from '../../../assets/app-ui/icons/x.png';
import { SCREEN_WIDTH } from '../../phone';
import { APPEAR_OFFSET, appTimings, DEVICE_PIXEL_VARIABLE } from './app-behavior';

/**
 * 퀴즈 섹션 폰에 그리는 앱 화면의 모양 값. 앱(Flutter) 코드의 값을 그대로 옮겼습니다.
 * 길이는 모두 앱의 논리 픽셀(pt)이고, 화면에서는 `--pt`(화면 너비 ÷ 402)를 곱해 폰 크기에 맞춥니다.
 * 홈페이지 디자인 토큰과 따로 둡니다. 앱 화면은 페이지 테마와 상관없이 앱 Nero 화이트 테마로 고정입니다.
 */

/** 앱 Nero 화이트 테마 색(앱 palette.dart). CSS 변수 `--app-color-<값>` */
export enum AppColor {
  Primary = 'primary',
  OnPrimary = 'on-primary',
  Accent = 'accent',
  Success = 'success',
  Info = 'info',
  /** 아직 표시하지 않은 단어의 발바닥 색 */
  Unmark = 'unmark',
  Hint = 'hint',
  Divider = 'divider',
  Disabled = 'disabled',
  /** 고양이 말풍선 뒤를 덮는 막(Palette.black900, 54%) */
  Scrim = 'scrim',
}

const ON_PRIMARY = '#242B32';

const appColors: Record<AppColor, string> = {
  [AppColor.Primary]: '#F9F9F9',
  [AppColor.OnPrimary]: ON_PRIMARY,
  [AppColor.Accent]: '#EC5987',
  [AppColor.Success]: '#2F80ED',
  [AppColor.Info]: '#877CFF',
  [AppColor.Unmark]: `color-mix(in srgb, ${ON_PRIMARY} 60%, transparent)`,
  [AppColor.Hint]: '#9C9C9C',
  [AppColor.Divider]: '#D7D7D7',
  [AppColor.Disabled]: '#B0B0B0',
  [AppColor.Scrim]: 'rgb(10 10 8 / 54%)',
};

/** 앱 글자 크기 배율(typo_scale.dart의 기본값 small) */
const TYPO_SCALE = 1.2;

/** 앱 글자 크기(G.h2 등). CSS 변수 `--app-text-<값>` */
export enum AppText {
  H2 = 'h2',
  H5 = 'h5',
  H6 = 'h6',
  H7 = 'h7',
  Body2 = 'body2',
  /** 플래시카드를 밀 때 나오는 TOO EASY·TOO HARD(G.typoSize(24)) */
  SwipeLabel = 'swipe-label',
}

/** 배율을 곱하기 전 크기 */
const appTextBaseSizes: Record<AppText, number> = {
  [AppText.H2]: 24,
  [AppText.H5]: 16,
  [AppText.H6]: 14.5,
  [AppText.H7]: 13,
  [AppText.Body2]: 10,
  [AppText.SwipeLabel]: 24,
};

/** 앱 글자 굵기(typo_weight.dart). 굵게는 500입니다. */
export enum AppFontWeight {
  Normal = 400,
  Bold = 500,
}

/** 앱이 줄 높이를 따로 정한 글자(G.typoHeight)의 줄 높이. CSS 변수 `--app-typo-height` */
const TYPO_HEIGHT = 1.4;

/** 여러 화면에서 쓰는 앱 치수(dimens.dart 등, pt). CSS 변수 `--app-<값>` */
export enum AppDimen {
  SidePadding = 'side-padding',
  ButtonHeight = 'button-height',
  ButtonHeightLarge = 'button-height-large',
  ButtonRadius = 'button-radius',
  QuizButtonRadius = 'quiz-button-radius',
  IconNormal = 'icon-normal',
  IconLarge = 'icon-large',
  IconSuper = 'icon-super',
  TextFieldRadius = 'text-field-radius',
  SelectChipRadius = 'select-chip-radius',
  WrapSpacing = 'wrap-spacing',
  WrapRunSpacing = 'wrap-run-spacing',
  QuizSidePadding = 'quiz-side-padding',
  /** 문제 번호와 발바닥이 놓이는 위쪽·옆쪽 여백(quizHeaderActionsTopPadding, quizHeaderActionsSidePadding) */
  QuizHeaderTop = 'quiz-header-top',
  QuizHeaderSide = 'quiz-header-side',
  /** 앱 바 높이(kToolbarHeight) */
  ToolbarHeight = 'toolbar-height',
  NeroHangingSize = 'nero-hanging-size',
  /** 화면을 찍은 iPhone의 위아래 안전 영역. 앱은 이 안에 그려집니다. */
  SafeAreaTop = 'safe-area-top',
  SafeAreaBottom = 'safe-area-bottom',
}

export const appDimens: Record<AppDimen, number> = {
  [AppDimen.SidePadding]: 16,
  [AppDimen.ButtonHeight]: 42,
  [AppDimen.ButtonHeightLarge]: 58,
  [AppDimen.ButtonRadius]: 8,
  [AppDimen.QuizButtonRadius]: 16,
  [AppDimen.IconNormal]: 24,
  [AppDimen.IconLarge]: 32,
  [AppDimen.IconSuper]: 38,
  [AppDimen.TextFieldRadius]: 4,
  [AppDimen.SelectChipRadius]: 8,
  [AppDimen.WrapSpacing]: 4,
  [AppDimen.WrapRunSpacing]: 6,
  [AppDimen.QuizSidePadding]: 36,
  [AppDimen.QuizHeaderTop]: 12,
  [AppDimen.QuizHeaderSide]: 8,
  [AppDimen.ToolbarHeight]: 56,
  [AppDimen.NeroHangingSize]: 42,
  [AppDimen.SafeAreaTop]: 62,
  [AppDimen.SafeAreaBottom]: 34,
};

/** 앱 글꼴(typo_family.dart) */
export enum AppFont {
  NotoSansKR = 'Noto Sans KR',
  NotoSans = 'Noto Sans',
}

const KOREAN_FIRST = `'${AppFont.NotoSansKR}', '${AppFont.NotoSans}', sans-serif`;
const LATIN_FIRST = `'${AppFont.NotoSans}', '${AppFont.NotoSansKR}', sans-serif`;
/** Noto Sans에 없는 글자(한자, 태국 문자)는 앱처럼 기기 글꼴 대신 사이트가 그 언어에 쓰는 글꼴로 그립니다. */
const withScriptFont = (font: string) => `'${AppFont.NotoSans}', '${font}', sans-serif`;

/** 앱 언어가 한국어면 Noto Sans KR, 아니면 Noto Sans를 씁니다. 그 글꼴에 없는 글자는 다음 글꼴로 그립니다. */
const appFontFamilies: Record<Locale, string> = {
  [Locale.Ko]: KOREAN_FIRST,
  [Locale.En]: LATIN_FIRST,
  [Locale.Ru]: LATIN_FIRST,
  [Locale.Vi]: LATIN_FIRST,
  [Locale.Es]: LATIN_FIRST,
  [Locale.ZhHant]: withScriptFont('Noto Sans TC Variable'),
  [Locale.Uk]: LATIN_FIRST,
  [Locale.Id]: LATIN_FIRST,
  [Locale.Tr]: LATIN_FIRST,
  [Locale.Pt]: LATIN_FIRST,
  [Locale.ZhHans]: withScriptFont('Noto Sans SC Variable'),
  [Locale.Th]: withScriptFont('Noto Sans Thai Variable'),
};

interface AppFontFace {
  font: AppFont;
  weight: AppFontWeight;
  url: string;
  /** 파일에 든 글자 범위. 없으면 파일 전체입니다. */
  unicodeRange?: string;
  /** 글꼴 hhea ascent, descent(1000 = 1em) */
  ascent: number;
  descent: number;
}

/** Noto Sans를 나눈 파일마다 든 글자 범위. 파일은 앱 글꼴을 pyftsubset으로 이 범위만 남겨 만들었습니다. */
const NOTO_SANS_LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
/** 터키어, 베트남어 등 */
const NOTO_SANS_LATIN_EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0300-0303,U+0309,U+0323,U+0329,U+1D00-1DBF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';
/** 러시아어, 우크라이나어 */
const NOTO_SANS_CYRILLIC = 'U+0301,U+0400-052F,U+1C80-1C88,U+20B4,U+2116,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F';

/**
 * 앱에 든 글꼴 파일을 woff2로 바꾼 것. Noto Sans는 글자 범위별로 나눠, 페이지에 쓰인 글자의 파일만 받습니다.
 * 앱(Flutter)은 줄 높이를 ascent + descent로 잡고 줄 간격(lineGap)은 넣지 않아서,
 * 브라우저와 운영체제가 달라도 앱과 같게 나오도록 세 값을 직접 정합니다.
 */
const appFontFaces: AppFontFace[] = [
  { font: AppFont.NotoSansKR, weight: AppFontWeight.Normal, url: notoSansKr400, ascent: 983, descent: 279 },
  { font: AppFont.NotoSansKR, weight: AppFontWeight.Bold, url: notoSansKr500, ascent: 995, descent: 281 },
  ...[
    { weight: AppFontWeight.Normal, latin: notoSans400, latinExt: notoSans400LatinExt, cyrillic: notoSans400Cyrillic },
    { weight: AppFontWeight.Bold, latin: notoSans500, latinExt: notoSans500LatinExt, cyrillic: notoSans500Cyrillic },
  ].flatMap(({ weight, latin, latinExt, cyrillic }) =>
    [
      { url: latin, unicodeRange: NOTO_SANS_LATIN },
      { url: latinExt, unicodeRange: NOTO_SANS_LATIN_EXT },
      { url: cyrillic, unicodeRange: NOTO_SANS_CYRILLIC },
    ].map((file) => ({ font: AppFont.NotoSans, weight, ...file, ascent: 1069, descent: 293 })),
  ),
];

/** 앱 글꼴 @font-face 규칙 */
export const appFontFaceCss = appFontFaces
  .map(
    ({ font, weight, url, unicodeRange, ascent, descent }) =>
      `@font-face { font-family: '${font}'; font-style: normal; font-weight: ${weight}; font-display: swap; ` +
      `src: url('${url}') format('woff2');${unicodeRange ? ` unicode-range: ${unicodeRange};` : ''} ascent-override: ${ascent / 10}%; descent-override: ${descent / 10}%; line-gap-override: 0%; }`,
  )
  .join('\n');

/** 앱 아이콘(assets/icons). 그림의 모양만 쓰고 색은 앱처럼 글자색으로 칠합니다. */
export enum AppIcon {
  ArrowLeft = 'arrow_left',
  ArrowRight = 'arrow_right',
  Close = 'close',
  Enter = 'enter',
  EyeOff = 'eye_off',
  EyeOn = 'eye_on',
  O = 'o',
  Pause = 'pause',
  PawFill = 'paw-fill',
  Play = 'play',
  Refresh = 'refresh',
  Speak = 'speak',
  X = 'x',
}

export const appIcons: Record<AppIcon, ImageMetadata> = {
  [AppIcon.ArrowLeft]: arrowLeft,
  [AppIcon.ArrowRight]: arrowRight,
  [AppIcon.Close]: close,
  [AppIcon.Enter]: enter,
  [AppIcon.EyeOff]: eyeOff,
  [AppIcon.EyeOn]: eyeOn,
  [AppIcon.O]: o,
  [AppIcon.Pause]: pause,
  [AppIcon.PawFill]: pawFill,
  [AppIcon.Play]: play,
  [AppIcon.Refresh]: refresh,
  [AppIcon.Speak]: speak,
  [AppIcon.X]: x,
};

/** pt 값을 화면 크기에 맞춘 CSS 길이로 바꿉니다. `--pt`를 정한 앱 화면 안에서만 씁니다. */
export const pt = (value: number): string => `calc(${value} * var(--pt))`;

/** 앱 색 CSS 값 */
export const appColorVar = (color: AppColor): string => `var(--app-color-${color})`;

/** 앱 버튼 테두리 두께(buttonBorderWidth, pt) */
export const BUTTON_BORDER_WIDTH = 1;

/**
 * 테두리 두께 pt를 CSS 길이로 바꿉니다. 물리 픽셀 사이에 걸치는 두께는 브라우저가 곧은 변만 물리 픽셀에 맞춰 그리고
 * 둥근 모서리는 그대로 그려서 모서리만 진하고 울퉁불퉁해 보이므로, 물리 픽셀 단위로 반올림합니다(최소 1픽셀).
 */
export const borderWidth = (value: number): string => {
  const devicePixel = `var(${DEVICE_PIXEL_VARIABLE}, 1px)`;
  return `max(${devicePixel}, round(${pt(value)}, ${devicePixel}))`;
};

/** 여러 화면에서 쓰는 테두리 두께(pt). CSS 변수 `--app-border-<값>` */
export enum AppBorder {
  /** 카드, 칩, 입력 칸, 말풍선 등 */
  Normal = 'normal',
  /** 정답·오답 딱지(MultipleChoiceLabel) */
  ResultLabel = 'result-label',
  /** 플래시카드 TOO EASY·TOO HARD 딱지 */
  SwipeLabel = 'swipe-label',
}

const appBorders: Record<AppBorder, number> = {
  [AppBorder.Normal]: 1,
  [AppBorder.ResultLabel]: 1.5,
  [AppBorder.SwipeLabel]: 2,
};

/** 앱 화면 맨 바깥 요소에 거는 글꼴과 CSS 변수 */
export function appScreenStyle(locale: Locale): Record<string, string | number> {
  const variables = (prefix: string, record: Record<string, string>) =>
    Object.fromEntries(Object.entries(record).map(([key, value]) => [`--app-${prefix}${key}`, value]));
  const lengths = (record: Record<string, number>, scale = 1) =>
    Object.fromEntries(Object.entries(record).map(([key, value]) => [key, pt(value * scale)]));
  return {
    // 화면 너비를 기준(container)으로 두므로, 안쪽 요소에서 100cqw가 화면 너비입니다.
    '--pt': `calc(100cqw / ${SCREEN_WIDTH})`,
    'font-family': appFontFamilies[locale],
    ...variables('color-', appColors),
    ...variables('text-', lengths(appTextBaseSizes, TYPO_SCALE)),
    ...variables('', lengths(appDimens)),
    ...Object.fromEntries(Object.entries(appBorders).map(([key, value]) => [`--app-border-${key}`, borderWidth(value)])),
    '--app-typo-height': TYPO_HEIGHT,
    '--app-weight-bold': AppFontWeight.Bold,
    '--app-click-duration': `${appTimings.click}ms`,
    '--app-toast-fade': `${appTimings.toastFade}ms`,
    '--app-scrim-fade': `${appTimings.scrimFade}ms`,
    '--app-bubble-fade': `${appTimings.bubbleFade}ms`,
    '--app-appear-offset': pt(APPEAR_OFFSET),
  };
}
