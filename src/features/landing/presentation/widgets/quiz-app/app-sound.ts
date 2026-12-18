import bark from '../../../assets/app-ui/sounds/nero/bark.mp3?url';
import bark2 from '../../../assets/app-ui/sounds/nero/bark2.mp3?url';
import correct from '../../../assets/app-ui/sounds/correct.mp3?url';
import mark from '../../../assets/app-ui/sounds/mark.mp3?url';
import rewind from '../../../assets/app-ui/sounds/rewind.mp3?url';
import swipe from '../../../assets/app-ui/sounds/swipe.mp3?url';
import wrong from '../../../assets/app-ui/sounds/wrong.mp3?url';

/**
 * 퀴즈 섹션 앱 화면의 효과음. 앱(assets/sounds)의 소리 파일을 그대로 씁니다. 브라우저 스크립트에서만 씁니다.
 */

/** 앱 SoundEffect */
export enum SoundEffect {
  Correct = 'correct',
  Wrong = 'wrong',
  Mark = 'mark',
  Swipe = 'swipe',
  Rewind = 'rewind',
}

const soundUrls: Record<SoundEffect, string> = {
  [SoundEffect.Correct]: correct,
  [SoundEffect.Wrong]: wrong,
  [SoundEffect.Mark]: mark,
  [SoundEffect.Swipe]: swipe,
  [SoundEffect.Rewind]: rewind,
};

/** Nero를 누르면 이 가운데 하나가 납니다(앱 Nero.barkSoundList). */
const barkUrls = [bark, bark2];

const sources = new Map<string, HTMLAudioElement>();

const sourceOf = (url: string): HTMLAudioElement => {
  let source = sources.get(url);
  if (!source) {
    source = new Audio(url);
    source.preload = 'auto';
    sources.set(url, source);
  }
  return source;
};

/** 같은 소리가 겹쳐 나도 끊기지 않도록 매번 복사해서 틉니다. 브라우저가 막으면 소리 없이 넘어갑니다. */
const play = (url: string) => {
  const audio = sourceOf(url).cloneNode() as HTMLAudioElement;
  audio.play().catch(() => undefined);
};

export const playSound = (effect: SoundEffect): void => play(soundUrls[effect]);

export const playBark = (): void => play(barkUrls[Math.floor(Math.random() * barkUrls.length)]!);

/** 처음 소리가 늦게 나지 않도록 미리 받아 둡니다. */
export const preloadSounds = (): void => [...Object.values(soundUrls), ...barkUrls].forEach(sourceOf);
