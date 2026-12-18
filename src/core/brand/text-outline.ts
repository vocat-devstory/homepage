/**
 * 빌드할 때 그리는 이미지에 글자를 넣으려고, 글자를 SVG 선(path)으로 바꿉니다.
 * 빌드하는 컴퓨터에 깔린 글꼴과 상관없이 늘 같은 모습이 나오게, 페이지가 쓰는 글꼴 파일(Pretendard, @fontsource-variable)을 직접 읽습니다.
 * 글꼴 순서는 페이지와 같은 localeFonts를 따르고, 앞 글꼴에 없는 글자는 다음 글꼴로 그립니다.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { FontWeight, LocaleFont, localeFonts } from '@core/design-system/tokens/typography';
import type { Locale } from '@core/i18n/locale';
import * as fontkit from 'fontkit';

const require = createRequire(import.meta.url);
const decompressWoff2: (buffer: Buffer) => Promise<Uint8Array> = require('wawoff2').decompress;

const PRETENDARD = 'Pretendard';
type Typeface = typeof PRETENDARD | LocaleFont;

/** Pretendard는 굵기마다 파일이 따로 있습니다. */
const pretendardFileNames: Record<FontWeight, string> = {
  [FontWeight.Regular]: 'Regular',
  [FontWeight.Medium]: 'Medium',
  [FontWeight.SemiBold]: 'SemiBold',
  [FontWeight.Bold]: 'Bold',
  [FontWeight.ExtraBold]: 'ExtraBold',
};

/** 언어별 글꼴의 패키지. 글자 범위별로 나뉜 가변 글꼴 파일(*-wght-normal.woff2)을 모두 읽습니다. */
const localeFontPackages: Record<LocaleFont, string> = {
  [LocaleFont.NotoSansSC]: '@fontsource-variable/noto-sans-sc',
  [LocaleFont.NotoSansTC]: '@fontsource-variable/noto-sans-tc',
  [LocaleFont.NotoSansThai]: '@fontsource-variable/noto-sans-thai',
};

const loadedFaces = new Map<string, Promise<fontkit.Font[]>>();

async function loadLocaleFont(font: LocaleFont, weight: FontWeight): Promise<fontkit.Font[]> {
  const filesDir = join(dirname(require.resolve(`${localeFontPackages[font]}/LICENSE`)), 'files');
  const files = readdirSync(filesDir).filter((name) => name.endsWith('-wght-normal.woff2'));
  const faces: fontkit.Font[] = [];
  // 압축을 푸는 모듈이 결과를 한 버퍼에 돌려 써서, 하나씩 풀고 바로 복사합니다.
  for (const name of files) {
    const ttf = Buffer.from(await decompressWoff2(readFileSync(join(filesDir, name))));
    faces.push((fontkit.create(ttf) as fontkit.Font).getVariation({ wght: weight }));
  }
  return faces;
}

/** 한 글꼴의 파일들. Pretendard는 한 파일, 언어별 글꼴은 글자 범위별 여러 파일입니다. */
function loadTypeface(typeface: Typeface, weight: FontWeight): Promise<fontkit.Font[]> {
  const key = `${typeface}:${weight}`;
  let faces = loadedFaces.get(key);
  if (!faces) {
    faces =
      typeface === PRETENDARD
        ? Promise.resolve([
            fontkit.create(readFileSync(require.resolve(`pretendard/dist/public/static/Pretendard-${pretendardFileNames[weight]}.otf`))) as fontkit.Font,
          ])
        : loadLocaleFont(typeface, weight);
    loadedFaces.set(key, faces);
  }
  return faces;
}

/** 페이지 언어의 글꼴 순서. 페이지 CSS(localeFontFamilies)와 같은 순서입니다. */
function typefaceOrder(locale: Locale): Typeface[] {
  const extra = localeFonts[locale];
  if (!extra) return [PRETENDARD];
  return extra.beforePretendard ? [extra.font, PRETENDARD] : [PRETENDARD, extra.font];
}

export interface OutlineStyle {
  locale: Locale;
  /** px */
  size: number;
  weight: FontWeight;
  /** 글자 크기 대비 자간 */
  letterSpacing: number;
}

export interface TextOutline {
  /** 글자 앞부터 끝 글자까지의 너비(px) */
  width: number;
  /** 왼쪽 끝 x, 기준선 y에 놓은 SVG path 데이터 */
  pathAt(x: number, baseline: number): string;
}

interface Run {
  face: fontkit.Font;
  text: string;
}

/** 글자마다 그릴 수 있는 첫 글꼴 파일을 골라, 같은 파일이 이어지는 글자끼리 묶습니다. 아무 글꼴에도 없으면 첫 글꼴로 둡니다. */
function splitRuns(text: string, families: fontkit.Font[][]): Run[] {
  const runs: Run[] = [];
  for (const char of text) {
    const codePoint = char.codePointAt(0) ?? 0;
    const face = families.flat().find((candidate) => candidate.hasGlyphForCodePoint(codePoint)) ?? families[0][0];
    const last = runs.at(-1);
    if (last?.face === face) last.text += char;
    else runs.push({ face, text: char });
  }
  return runs;
}

/** 한 줄 글자를 SVG 선으로 바꿉니다. 글자 모양 조합(태국어 성조 기호 등)은 fontkit이 글꼴 정보대로 맞춥니다. */
export async function outlineText(text: string, style: OutlineStyle): Promise<TextOutline> {
  const families = await Promise.all(typefaceOrder(style.locale).map((typeface) => loadTypeface(typeface, style.weight)));
  const tracking = style.letterSpacing * style.size;
  const glyphs: { path: fontkit.Path; scale: number; x: number; y: number }[] = [];
  let cursor = 0;
  for (const { face, text: runText } of splitRuns(text, families)) {
    const scale = style.size / face.unitsPerEm;
    const run = face.layout(runText);
    run.glyphs.forEach((glyph, index) => {
      const position = run.positions[index];
      glyphs.push({ path: glyph.path, scale, x: cursor + position.xOffset * scale, y: position.yOffset * scale });
      // 자간은 앞으로 나아가는 글자에만 더합니다. 위아래에 붙는 기호(advance 0)는 앞 글자에 그대로 붙어 있어야 합니다.
      if (position.xAdvance > 0) cursor += position.xAdvance * scale + tracking;
    });
  }
  return {
    width: Math.max(0, cursor - tracking),
    pathAt: (x, baseline) =>
      glyphs.map(({ path, scale, x: glyphX, y }) => path.scale(scale, -scale).translate(x + glyphX, baseline - y).toSVG()).join(''),
  };
}
