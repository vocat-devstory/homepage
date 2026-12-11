import { Locale } from '@core/i18n/locale';
import { en } from './en';
import { ko } from './ko';
import type { LandingMessages } from './landing-messages';

/** 언어를 더하면 여기서 컴파일 에러가 나서 빠진 문구를 알려 줍니다. */
export const landingMessages: Record<Locale, LandingMessages> = {
  [Locale.Ko]: ko,
  [Locale.En]: en,
};

export type { LandingMessages };
