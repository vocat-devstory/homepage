/**
 * 엎드려 자는 Nero. 앱 캐릭터 그림(assets/characters/nero/white/lie.png, 228×157)을 따라 그린 벡터이고, 좌표도 그 그림 기준입니다.
 * 원본 그림은 작아서 크게 쓰면 흐려지므로 크게 보여줄 때는 이 선을 씁니다.
 */

/** 원본 그림과 같은 좌표계 */
export const NERO_LYING_VIEW_BOX = '0 0 228 157';

/** 원본 그림과 같은 선 굵기 */
const STROKE_WIDTH = 4;

/** 따로 움직일 수 있게 나눈 몸의 부분. 그리는 순서(뒤에서 앞)대로 둡니다. */
export enum NeroLyingPart {
  /** 등과 꼬리 */
  Body = 'body',
  /** 앞발 */
  Paws = 'paws',
  /** 머리와 눈 */
  Head = 'head',
}

interface Shape {
  /** 보이는 선 */
  outline: string;
  /** 안쪽을 칠하려고 선 끝에서 앞 부분 뒤로 숨겨 닫는 길. 선은 긋지 않습니다. */
  fillClosure?: string;
}

const shapes: Record<NeroLyingPart, Shape[]> = {
  [NeroLyingPart.Body]: [
    { outline: 'M140 59 C178 57 211 68 222 96 C230 118 219 146 195 149 L105 152', fillClosure: 'L100 140 L136 105 Z' },
    { outline: 'M207 118 C196 135 155 139 105 144 C96 145 96 152 105 152' },
  ],
  [NeroLyingPart.Paws]: [
    { outline: 'M20 103 C19 122 24 141 40 142 L62 141 C71 140 73 131 71 126', fillClosure: 'L71 100 Z' },
    { outline: 'M71 126 C74 136 79 141 92 140 L118 138 C130 136 136 122 136 105', fillClosure: 'L71 100 Z' },
  ],
  [NeroLyingPart.Head]: [
    {
      outline:
        'M33 13 L41 32 C60 21 90 20 108 27 L122 12 C135 27 143 50 142 68 C141 100 112 124 75 124 C38 124 10 105 10 75 C10 55 22 35 33 13 Z',
      fillClosure: '',
    },
    { outline: 'M41 54.5 H66 M92 54 L119 57.5' },
  ],
};

interface NeroLyingOptions {
  /** 선 색 */
  ink: string;
  /** 몸 안쪽 색 */
  face: string;
}

const shapeSvg = ({ outline, fillClosure }: Shape, face: string): string =>
  (fillClosure === undefined ? '' : `<path d="${outline} ${fillClosure}" fill="${face}" stroke="none"/>`) +
  `<path d="${outline}" fill="none"/>`;

/** 엎드린 Nero를 그리는 SVG 조각. 부분마다 data-nero-part 속성이 붙은 <g>로 묶여 있어 따로 움직일 수 있습니다. */
export const neroLyingSvg = ({ ink, face }: NeroLyingOptions): string =>
  `<g stroke="${ink}" stroke-width="${STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round">` +
  Object.values(NeroLyingPart)
    .map((part) => `<g data-nero-part="${part}">${shapes[part].map((shape) => shapeSvg(shape, face)).join('')}</g>`)
    .join('') +
  '</g>';
