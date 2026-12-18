import { Locale } from '@core/i18n/locale';
import { en } from './en';
import { es } from './es';
import { id } from './id';
import { ko } from './ko';
import type { LandingMessages } from './landing-messages';
import { pt } from './pt';
import { ru } from './ru';
import { th } from './th';
import { tr } from './tr';
import { uk } from './uk';
import { vi } from './vi';
import { zhHans } from './zh-hans';
import { zhHant } from './zh-hant';

/** 언어를 더하면 여기서 컴파일 에러가 나서 빠진 문구를 알려 줍니다. */
export const landingMessages: Record<Locale, LandingMessages> = {
  [Locale.Ko]: ko,
  [Locale.En]: en,
  [Locale.Ru]: ru,
  [Locale.Vi]: vi,
  [Locale.Es]: es,
  [Locale.ZhHant]: zhHant,
  [Locale.Uk]: uk,
  [Locale.Id]: id,
  [Locale.Tr]: tr,
  [Locale.Pt]: pt,
  [Locale.ZhHans]: zhHans,
  [Locale.Th]: th,
};

export type { LandingMessages };
