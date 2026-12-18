import { THEME_ATTRIBUTE, THEME_ONLY_ATTRIBUTE } from '../theme/theme-preference';
import { borderWidth } from './border';
import { layout } from './layout';
import { durations, easings } from './motion';
import { radii } from './radius';
import { shadows } from './shadow';
import { space } from './spacing';
import { brandColors, colorScheme, gradients, ThemeMode, type BrandColor, type ColorRole } from './theme';
import { localeTags, type Locale } from '@core/i18n/locale';
import { fontFamily, localeFontFamilies, textClass, textStyles, type TextStyle } from './typography';

/**
 * 토큰(TS)을 CSS 변수로 바꿉니다. CSS 변수 이름은 여기서만 정합니다.
 * BaseLayout이 결과를 <head>에 넣습니다.
 */

type Declarations = Record<string, string | number>;

const block = (selector: string, decls: Declarations): string =>
  `${selector} {\n${Object.entries(decls)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n')}\n}`;

const prefixed = <K extends string>(prefix: string, record: Record<K, string | number>): Declarations =>
  Object.fromEntries(Object.entries(record).map(([key, value]) => [`--${prefix}-${key}`, value as string | number]));

export const colorVar = (role: ColorRole | BrandColor): string => `--color-${role}`;
export const textVar = (style: TextStyle, prop: 'size' | 'line-height' | 'weight' | 'letter-spacing'): string =>
  `--text-${style}-${prop}`;

const themeSelector = (mode: ThemeMode): string => `[${THEME_ATTRIBUTE}="${mode}"]`;

const themeDeclarations = (mode: ThemeMode): Declarations => ({
  'color-scheme': mode,
  ...prefixed('color', colorScheme[mode]),
});

function staticDeclarations(): Declarations {
  const textVars: Declarations = {};
  for (const [style, spec] of Object.entries(textStyles) as [TextStyle, (typeof textStyles)[TextStyle]][]) {
    textVars[textVar(style, 'size')] = spec.size;
    textVars[textVar(style, 'line-height')] = spec.lineHeight;
    textVars[textVar(style, 'weight')] = spec.weight;
    textVars[textVar(style, 'letter-spacing')] = spec.letterSpacing;
  }
  return {
    '--font-family': fontFamily,
    ...textVars,
    ...prefixed('color', brandColors),
    ...prefixed('gradient', gradients),
    ...Object.fromEntries(Object.entries(space).map(([step, px]) => [`--space-${step}`, `${px}px`])),
    ...prefixed('radius', radii),
    ...prefixed('shadow', shadows),
    '--border-width': borderWidth,
    ...prefixed('layout', layout),
    ...prefixed('motion-duration', durations),
    ...prefixed('motion-easing', easings),
  };
}

/** `data-theme-only` 요소를 지금 테마가 아닐 때 숨깁니다. 테마는 가장 가까운 `data-theme` 조상이 아니라 문서 기준입니다. */
function themeOnlyRules(): string {
  const modes = Object.values(ThemeMode);
  const only = (mode: ThemeMode): string => `[${THEME_ONLY_ATTRIBUTE}="${mode}"]`;
  const hidden = { display: 'none' };
  const byAttribute = modes.flatMap((current) =>
    modes.filter((other) => other !== current).map((other) => block(`:root${themeSelector(current)} ${only(other)}`, hidden)),
  );
  // JS가 꺼져 있어 data-theme가 없을 때는 시스템 설정을 따릅니다.
  const noAttribute = `:root:not([${THEME_ATTRIBUTE}])`;
  return [
    ...byAttribute,
    `@media not (prefers-color-scheme: dark) {\n${block(`${noAttribute} ${only(ThemeMode.Dark)}`, hidden)}\n}`,
    `@media (prefers-color-scheme: dark) {\n${block(`${noAttribute} ${only(ThemeMode.Light)}`, hidden)}\n}`,
  ].join('\n');
}

function textClasses(): string {
  return (Object.keys(textStyles) as TextStyle[])
    .map((style) =>
      block(`.${textClass(style)}`, {
        'font-size': `var(${textVar(style, 'size')})`,
        'line-height': `var(${textVar(style, 'line-height')})`,
        'font-weight': `var(${textVar(style, 'weight')})`,
        'letter-spacing': `var(${textVar(style, 'letter-spacing')})`,
      }),
    )
    .join('\n');
}

/** 언어별 글꼴. 페이지 언어(<html lang>)에 맞춰 --font-family를 바꾸고, body가 그 값을 씁니다. */
function localeFontRules(): string {
  return (Object.entries(localeFontFamilies) as [Locale, string][])
    .map(([locale, family]) => block(`:root:lang(${localeTags[locale]})`, { '--font-family': family }))
    .join('\n');
}

export function buildDesignTokensCss(): string {
  return [
    block(':root', staticDeclarations()),
    // 기본은 라이트. data-theme 속성은 <html>뿐 아니라 어느 요소에나 붙일 수 있습니다.
    block(`:root, ${themeSelector(ThemeMode.Light)}`, themeDeclarations(ThemeMode.Light)),
    block(themeSelector(ThemeMode.Dark), themeDeclarations(ThemeMode.Dark)),
    // JS가 꺼져 있어 data-theme가 없을 때는 시스템 설정을 따릅니다.
    `@media (prefers-color-scheme: dark) {\n${block(`:root:not([${THEME_ATTRIBUTE}])`, themeDeclarations(ThemeMode.Dark))}\n}`,
    `@media (prefers-reduced-motion: reduce) {\n${block(':root', Object.fromEntries(Object.keys(durations).map((key) => [`--motion-duration-${key}`, '0ms'])))}\n}`,
    themeOnlyRules(),
    localeFontRules(),
    textClasses(),
  ].join('\n\n');
}
