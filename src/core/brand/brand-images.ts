/**
 * 빌드할 때 그리는 브랜드 이미지(파비콘, 앱 아이콘, 공유 미리보기). 라이트 테마 색으로 그립니다.
 * 파비콘과 앱 아이콘은 Nero 얼굴 선(nero-head.ts)으로, 공유 미리보기는 언어별 문구와 앱 화면으로 그립니다.
 * 이미지 파일을 따로 두지 않아 색이나 문구를 바꾸면 이미지도 같이 바뀝니다.
 */
import { resolve } from 'node:path';
import sharp from 'sharp';
import { BrandColor, brandColors, ColorRole, colorScheme, ThemeMode } from '@core/design-system/tokens/theme';
import { FontWeight } from '@core/design-system/tokens/typography';
import type { Locale } from '@core/i18n/locale';
import { APP_NAME } from './brand';
import { type AppIconSize, OG_IMAGE_SIZE } from './brand-image-sizes';
import { neroHeadSquareViewBox, neroHeadSvg } from './nero-head';
import { outlineText } from './text-outline';

const colors = colorScheme[ThemeMode.Light];
const PAPER = colors[ColorRole.Primary];
const INK = colors[ColorRole.OnPrimary];
const HIGHLIGHT = colors[ColorRole.Highlight];

const svg = (viewBox: string, width: number, height: number, body: string): Buffer =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}">${body}</svg>`);

/** 탭에 보이는 파비콘. 16px에서도 보이게 선을 굵게 하고, 어두운 탭에서도 보이게 얼굴을 칠합니다. */
export const faviconSvg = (): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${neroHeadSquareViewBox(0.9)}">${neroHeadSvg({ ink: INK, face: PAPER, strokeWidth: 18 })}</svg>`;

/** 종이 바탕 정사각형 앱 아이콘 */
export const renderAppIcon = async (size: AppIconSize): Promise<Uint8Array<ArrayBuffer>> => {
  const viewBox = neroHeadSquareViewBox(0.7);
  const [x, y, side] = viewBox.split(' ').map(Number);
  const body = `<rect x="${x}" y="${y}" width="${side}" height="${side}" fill="${PAPER}"/>${neroHeadSvg({ ink: INK, face: PAPER, strokeWidth: 12 })}`;
  return new Uint8Array(await sharp(svg(viewBox, size, size, body)).png().toBuffer());
};

const UNMARK = colors[ColorRole.Unmark];
const DEVICE_BODY = brandColors[BrandColor.DeviceBody];

/** 폰 위에 매달린 Nero(character.ts의 Hanging). 프로젝트 폴더에서 빌드한다고 보고 파일을 직접 읽습니다. */
const NERO_HANGING_FILE = resolve('src/core/brand/assets/characters/nero/white/hanging.png');

/** 공유 미리보기 배치(px). 왼쪽에 앱 이름, 제목, 소개를 두고 오른쪽에 아래가 잘린 폰을 둡니다. */
const og = {
  padding: 80,
  brand: { size: 40, letterSpacing: -0.02, top: 88 },
  title: { size: 74, letterSpacing: -0.035, lineStep: 1.42 },
  lead: { size: 28, letterSpacing: -0.01, gap: 44 },
  /** 제목·소개와 폰 사이 최소 간격. 긴 문구는 이 안에 들어오게 글자를 줄입니다. */
  copyGap: 64,
  /** 제목 마지막 줄 아래쪽에 긋는 형광펜. 기준선에서 글자 크기 대비 위·아래 끝입니다. */
  mark: { top: 0.4, bottom: 0.24, overhang: 8, tilt: -1 },
  phone: { width: 330, top: 168, rightInset: 70, radius: 56, bezel: 11 },
  /** Nero 너비, 가운데 위치(폰 너비 대비), 폰 위 모서리가 지나는 높이(그림 높이 대비) */
  nero: { width: 68, center: 0.78, edge: 0.8 },
} as const;

export interface OgImageContent {
  locale: Locale;
  /** 랜딩 첫 화면 제목 줄들. 마지막 줄에 형광펜을 긋습니다. */
  titleLines: string[];
  lead: string;
  /** 폰에 띄울 앱 화면 파일 경로 */
  screenFile: string;
}

/** 글자가 maxWidth를 넘으면 넘지 않을 만큼 글자 크기를 줄입니다. */
const fitSize = (size: number, width: number, maxWidth: number): number => (width > maxWidth ? Math.floor((size * maxWidth) / width) : size);

/**
 * 공유 미리보기. 랜딩 첫 화면처럼 왼쪽에 앱 이름, 제목(마지막 줄에 형광펜), 소개를 두고,
 * 오른쪽에 앱 화면을 띄운 폰을 아래가 잘리게 놓은 뒤 폰 위 모서리에 Nero를 매답니다.
 */
export const renderOgImage = async ({ locale, titleLines, lead, screenFile }: OgImageContent): Promise<Uint8Array<ArrayBuffer>> => {
  const { width, height } = OG_IMAGE_SIZE;
  const { padding, phone, nero } = og;
  const phoneLeft = width - phone.rightInset - phone.width;
  const copyMaxWidth = phoneLeft - og.copyGap - padding;

  const brand = await outlineText(APP_NAME, { locale, size: og.brand.size, weight: FontWeight.ExtraBold, letterSpacing: og.brand.letterSpacing });
  const brandPath = brand.pathAt(padding, og.brand.top + og.brand.size * 0.76);

  // 가장 긴 줄이 들어오는 크기로 제목 줄을 모두 같은 크기로 그립니다.
  const titleStyle = { locale, weight: FontWeight.ExtraBold, letterSpacing: og.title.letterSpacing };
  const measured = await Promise.all(titleLines.map((line) => outlineText(line, { ...titleStyle, size: og.title.size })));
  const titleSize = fitSize(og.title.size, Math.max(...measured.map((line) => line.width)), copyMaxWidth);
  const titles = titleSize === og.title.size ? measured : await Promise.all(titleLines.map((line) => outlineText(line, { ...titleStyle, size: titleSize })));

  const leadStyle = { locale, weight: FontWeight.SemiBold, letterSpacing: og.lead.letterSpacing };
  const leadMeasured = await outlineText(lead, { ...leadStyle, size: og.lead.size });
  const leadSize = fitSize(og.lead.size, leadMeasured.width, copyMaxWidth);
  const leadText = leadSize === og.lead.size ? leadMeasured : await outlineText(lead, { ...leadStyle, size: leadSize });

  // 제목과 소개를 한 덩어리로 세로 가운데에 둡니다. 위치는 모두 기준선입니다.
  const titleStep = titleSize * og.title.lineStep;
  const blockHeight = titleStep * (titles.length - 1) + titleSize + og.lead.gap + leadSize;
  const firstBaseline = (height - blockHeight) / 2 + titleSize * 0.9;
  const lastBaseline = firstBaseline + titleStep * (titles.length - 1);
  const leadBaseline = lastBaseline + og.lead.gap + leadSize;

  const last = titles[titles.length - 1];
  const markTop = lastBaseline - titleSize * og.mark.top;
  const markHeight = titleSize * (og.mark.top + og.mark.bottom);
  const mark =
    `<rect x="${padding - og.mark.overhang}" y="${markTop}" width="${last.width + og.mark.overhang * 2}" height="${markHeight}" rx="3" fill="${HIGHLIGHT}"` +
    ` transform="rotate(${og.mark.tilt} ${padding} ${markTop + markHeight / 2})"/>`;

  const titlePaths = titles.map((line, index) => line.pathAt(padding, firstBaseline + titleStep * index)).join('');
  const copy =
    `<path d="${brandPath}${titlePaths}" fill="${INK}"/>` + `<path d="${leadText.pathAt(padding, leadBaseline)}" fill="${UNMARK}"/>`;

  // 폰 몸체는 이미지 아래로 넘치게 그려 아래가 잘려 보이게 합니다.
  const screenLeft = phoneLeft + phone.bezel;
  const screenTop = phone.top + phone.bezel;
  const screenWidth = phone.width - phone.bezel * 2;
  const screenHeight = height - screenTop;
  const screenRadius = phone.radius - phone.bezel;
  const body = `<rect x="${phoneLeft}" y="${phone.top}" width="${phone.width}" height="${height}" rx="${phone.radius}" fill="${DEVICE_BODY}"/>`;

  // 앱 화면은 위쪽만 쓰고, 화면 모서리처럼 위 두 모서리를 둥글게 깎습니다.
  const screenMask = svg(
    `0 0 ${screenWidth} ${screenHeight}`,
    screenWidth,
    screenHeight,
    `<rect width="${screenWidth}" height="${screenHeight + screenRadius}" rx="${screenRadius}"/>`,
  );
  const screen = await sharp(screenFile)
    .resize({ width: screenWidth })
    .extract({ left: 0, top: 0, width: screenWidth, height: screenHeight })
    .composite([{ input: screenMask, blend: 'dest-in' }])
    .png()
    .toBuffer();

  const neroImage = await sharp(NERO_HANGING_FILE).resize({ width: nero.width }).png().toBuffer({ resolveWithObject: true });
  const neroLeft = Math.round(phoneLeft + phone.width * nero.center - nero.width / 2);
  const neroTop = Math.round(phone.top - neroImage.info.height * nero.edge);

  const background = svg(`0 0 ${width} ${height}`, width, height, `<rect width="${width}" height="${height}" fill="${PAPER}"/>${mark}${copy}${body}`);
  const image = await sharp(background)
    .composite([
      { input: screen, left: screenLeft, top: screenTop },
      { input: neroImage.data, left: neroLeft, top: neroTop },
    ])
    .png()
    .toBuffer();
  return new Uint8Array(image);
};
