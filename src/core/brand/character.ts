import { ThemeMode } from '@core/design-system/tokens/theme';
import type { ImageMetadata } from 'astro';
import logo from './assets/logo.jpg';
import darkHanging from './assets/characters/nero/dark-blue/hanging.png';
import darkHead from './assets/characters/nero/dark-blue/head.png';
import darkLie from './assets/characters/nero/dark-blue/lie.png';
import darkSit from './assets/characters/nero/dark-blue/sit.png';
import lightHanging from './assets/characters/nero/white/hanging.png';
import lightHead from './assets/characters/nero/white/head.png';
import lightLie from './assets/characters/nero/white/lie.png';
import lightSit from './assets/characters/nero/white/sit.png';

/** 앱 assets/themes/nero 에서 가져온 캐릭터 이미지 */
export enum CharacterPose {
  Head = 'head',
  Sit = 'sit',
  Lie = 'lie',
  /** 앞발을 걸치고 매달린 모습. 이미지 아래쪽이 걸친 모서리입니다. */
  Hanging = 'hanging',
}

export const characterImages: Record<ThemeMode, Record<CharacterPose, ImageMetadata>> = {
  [ThemeMode.Light]: {
    [CharacterPose.Head]: lightHead,
    [CharacterPose.Sit]: lightSit,
    [CharacterPose.Lie]: lightLie,
    [CharacterPose.Hanging]: lightHanging,
  },
  [ThemeMode.Dark]: {
    [CharacterPose.Head]: darkHead,
    [CharacterPose.Sit]: darkSit,
    [CharacterPose.Lie]: darkLie,
    [CharacterPose.Hanging]: darkHanging,
  },
};

export const logoImage: ImageMetadata = logo;
