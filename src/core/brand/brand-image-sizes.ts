/** 빌드할 때 그리는 브랜드 이미지(brand-images.ts)의 크기. 화면 코드가 sharp 없이 가져다 쓸 수 있게 따로 둡니다. */

/** 홈 화면에 추가할 때 쓰는 앱 아이콘 크기(px) */
export enum AppIconSize {
  /** iOS 홈 화면(apple-touch-icon) */
  AppleTouch = 180,
  /** 웹 앱 manifest */
  Manifest = 192,
  /** 웹 앱 manifest, 스플래시 화면 */
  ManifestLarge = 512,
}

export const appIconSizes = Object.values(AppIconSize).filter((value): value is AppIconSize => typeof value === 'number');

/** 공유 미리보기 이미지 크기(px). 페이스북·X·카카오톡 등이 권하는 1.91:1입니다. */
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;
