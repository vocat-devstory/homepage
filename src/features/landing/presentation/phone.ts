/**
 * 앱 화면을 끼우는 폰(PhoneFrame)의 치수. 화면을 찍은 iPhone(402×874pt)에서 왔고, 비율만 의미가 있습니다.
 * 폰을 화면 높이에 맞춰 키우거나 줄이는 섹션도 이 값으로 폰 전체 높이를 계산합니다.
 */

/** 화면 크기(pt) */
export const SCREEN_WIDTH = 402;
export const SCREEN_HEIGHT = 874;

/** 화면 바깥 몸체 두께. 폰 너비 대비 %입니다. */
export const BEZEL_PERCENT = 3.6;

/** 몸체까지 더한 폰 전체의 높이 ÷ 너비. 폰 너비를 정하면 높이가 이 비율로 따라옵니다. */
export const PHONE_ASPECT =
  (1 - (2 * BEZEL_PERCENT) / 100) * (SCREEN_HEIGHT / SCREEN_WIDTH) + (2 * BEZEL_PERCENT) / 100;
