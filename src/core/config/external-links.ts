/**
 * 사이트 밖을 가리키는 값(스토어, 연락처 등)은 모두 여기에서만 정합니다.
 * 화면 파일에는 이 값을 직접 적지 않고 가져다 씁니다.
 */

/** 이 사이트가 올라가는 주소. canonical, sitemap, 공유 미리보기 같은 절대 주소를 여기서 만듭니다. */
export const SITE_URL = 'https://vocat.devstory.co.kr';

/** 앱을 내려받는 스토어 */
export enum Store {
  AppStore = 'app-store',
  GooglePlay = 'google-play',
}

/** iOS Safari 앱 설치 배너(apple-itunes-app)에도 씁니다. */
export const APP_STORE_ID = '1538546706';
const ANDROID_PACKAGE = 'kr.co.devstory.vocat';

export const storeLinks: Record<Store, string> = {
  [Store.AppStore]: `https://apps.apple.com/app/id${APP_STORE_ID}`,
  [Store.GooglePlay]: `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`,
};

/** 화면에 보여줄 스토어 순서 */
export const storeOrder: readonly Store[] = [Store.AppStore, Store.GooglePlay];

/** 구글 태그 관리자 컨테이너. GA는 이 컨테이너 안의 태그가 보냅니다. */
const GTM_CONTAINER_ID = 'GTM-WS7RLJ87';
export const gtmScriptUrl = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;

export const contactEmail = 'devstory.co.kr@gmail.com';

/** 저작권 표기에 쓰는 개발사 이름 */
export const publisherName = 'devstory';
