import type { ImageMetadata } from 'astro';
import logo from './assets/logo.jpg';
import hanging from './assets/characters/nero/white/hanging.png';
import head from './assets/characters/nero/white/head.png';
import lie from './assets/characters/nero/white/lie.png';
import sit from './assets/characters/nero/white/sit.png';

/** 앱 assets/themes/nero 에서 가져온 캐릭터 이미지 */
export enum CharacterPose {
  Head = 'head',
  Sit = 'sit',
  Lie = 'lie',
  /** 앞발을 걸치고 매달린 모습. 이미지 아래쪽이 걸친 모서리입니다. */
  Hanging = 'hanging',
}

/** Nero는 페이지 테마와 상관없이 늘 캐릭터 그대로의 흰 고양이로 씁니다. */
export const characterImages: Record<CharacterPose, ImageMetadata> = {
  [CharacterPose.Head]: head,
  [CharacterPose.Sit]: sit,
  [CharacterPose.Lie]: lie,
  [CharacterPose.Hanging]: hanging,
};

export const logoImage: ImageMetadata = logo;
