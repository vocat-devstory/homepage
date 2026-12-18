/**
 * Nero 얼굴 선. 앱 로고(assets/logo.jpg, 512×512)를 따라 그린 벡터이고, 좌표도 그 로고 기준입니다.
 * 파비콘, 앱 아이콘, 공유 미리보기 이미지가 모두 이 선 하나로 Nero를 그립니다.
 */
import { ColorRole, colorScheme, ThemeMode } from '@core/design-system/tokens/theme';

const OUTLINE_PATH =
  'M158 130 L182 73 L203 104 C232 88 300 82 334 98 L355 67 L378 114 C396 152 398 208 376 242 C356 268 312 274 268 274 C222 274 172 270 150 242 C128 212 130 164 158 130 Z';
const EYES_PATH = 'M196 151 H244 M293 154 H345';

/** 로고와 같은 선 굵기 */
const LOGO_STROKE_WIDTH = 9;

/** 선 굵기를 뺀 얼굴의 테두리 상자(로고 좌표) */
export const neroHeadBounds = { x: 130, y: 67, width: 268, height: 207 } as const;

/** 캐릭터 그대로의 색: 검은 선에 흰 얼굴. 테마와 상관없이 Nero를 흰 고양이로 보여줄 때 씁니다. */
export const neroCharacterColors = {
  ink: colorScheme[ThemeMode.Light][ColorRole.OnPrimary],
  face: colorScheme[ThemeMode.Light][ColorRole.Primary],
} as const;

interface NeroHeadOptions {
  /** 선 색 */
  ink: string;
  /** 얼굴 안쪽 색. 어두운 바탕에서도 얼굴이 보이게 칠합니다. */
  face: string;
  /** 로고 좌표 기준 선 굵기. 작게 보일수록 굵게 씁니다. */
  strokeWidth?: number;
  transform?: string;
}

/** 얼굴을 그리는 SVG 조각(<g>) */
export const neroHeadSvg = ({ ink, face, strokeWidth = LOGO_STROKE_WIDTH, transform }: NeroHeadOptions): string =>
  `<g${transform ? ` transform="${transform}"` : ''} stroke="${ink}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">` +
  `<path d="${OUTLINE_PATH}" fill="${face}"/><path d="${EYES_PATH}" fill="none"/></g>`;

/** 얼굴이 가운데 오는 정사각형 viewBox. contentRatio는 얼굴 너비가 한 변에서 차지하는 비율입니다. */
export const neroHeadSquareViewBox = (contentRatio: number): string => {
  const side = neroHeadBounds.width / contentRatio;
  const centerX = neroHeadBounds.x + neroHeadBounds.width / 2;
  const centerY = neroHeadBounds.y + neroHeadBounds.height / 2;
  return `${centerX - side / 2} ${centerY - side / 2} ${side} ${side}`;
};
