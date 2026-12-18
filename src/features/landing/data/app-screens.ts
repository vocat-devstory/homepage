import { resolve } from 'node:path';
import { Locale, locales } from '@core/i18n/locale';
import type { ImageMetadata } from 'astro';
import { AppScreen } from '../domain/app-screen';

/**
 * 언어별 앱 화면. 파일은 `assets/screens/<언어>/<화면>.png`에 둡니다.
 * 출처: VoCat Dev 앱(iPhone 시뮬레이터)에 촬영용 단어장을 넣고 앱 언어를 바꿔 가며 찍었습니다.
 * 한국어와 영어가 아닌 언어는 한국어 화면과 같은 토익 단어에 그 언어로 뜻을 달았습니다.
 * 위젯과 잠금화면은 기기 언어도 함께 바꿔 찍고, 위젯 이름의 'Dev'와 상태 바의 통신사 이름은 지웠습니다.
 */
const files = import.meta.glob<ImageMetadata>('../assets/screens/*/*.png', { eager: true, import: 'default' });

/** 파일이 빠졌으면 빌드에서 바로 알 수 있게 멈춥니다. */
function screenFile(locale: Locale, screen: AppScreen): ImageMetadata {
  const path = `../assets/screens/${locale}/${screen}.png`;
  const file = files[path];
  if (!file) throw new Error(`앱 화면 파일이 없습니다: ${path}`);
  return file;
}

export const appScreens = Object.fromEntries(
  locales.map((locale) => [locale, Object.fromEntries(Object.values(AppScreen).map((screen) => [screen, screenFile(locale, screen)]))]),
) as Record<Locale, Record<AppScreen, ImageMetadata>>;

/**
 * 빌드할 때 이미지를 그리는 코드(공유 미리보기)가 읽는 앱 화면 파일 경로. 프로젝트 폴더에서 빌드한다고 보고 위 glob과 같은 폴더를 가리킵니다.
 */
export function appScreenFilePath(locale: Locale, screen: AppScreen): string {
  return resolve('src/features/landing/assets/screens', locale, `${screen}.png`);
}
