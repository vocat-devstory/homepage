/**
 * GA로 보내는 사용자 행동의 이름과 마크업 속성. 값은 구글 태그 관리자(GTM)의 dataLayer로 보내고, GA로 넘기는 일은 GTM 설정이 맡습니다.
 * 화면은 누를 수 있는 요소에 trackAttrs를, 섹션 맨 바깥 요소에 trackSectionAttrs를 펼쳐 넣기만 하면 track.ts가 한곳에서 받아 보냅니다.
 * 무엇을 눌렀는지(target)와 섹션 이름은 기능마다 enum으로 정하고, 기능 쪽에서 그 enum만 받는 함수로 감싸 씁니다.
 */

/** dataLayer에 보내는 이벤트 이름. GTM 맞춤 이벤트 트리거가 이 이름으로 받습니다. */
export enum AnalyticsEvent {
  Click = 'ui_click',
  ScrollDepth = 'scroll_depth',
  SectionView = 'section_view',
}

/** 이벤트와 함께 보내는 값의 이름. GTM 데이터 영역 변수와 GA4 맞춤 측정기준이 이 이름을 씁니다. */
export enum AnalyticsParam {
  /** 무엇을 눌렀는지 */
  ClickTarget = 'click_target',
  /** 누른 것의 세부 값(스토어, 언어, 퀴즈 종류 등) */
  ClickLabel = 'click_label',
  /** 누른 곳이나 도달한 섹션 */
  SectionName = 'section_name',
  /** 스크롤 깊이(%). GA4 기본 측정기준 '스크롤된 비율'과 같은 이름입니다. */
  PercentScrolled = 'percent_scrolled',
}

/** 스크롤 깊이를 보내는 지점(페이지 전체 높이 대비 %). 페이지를 볼 때마다 지점마다 한 번씩 보냅니다. */
export const SCROLL_DEPTH_MARKS: readonly number[] = [25, 50, 75, 90, 100];

/** 섹션이 화면의 이 비율 이상을 채우거나, 섹션 자신의 이 비율 이상이 보이면 도달로 봅니다. */
export const SECTION_VIEW_SHARE = 0.5;

export const TRACK_TARGET_ATTRIBUTE = 'data-track';
export const TRACK_LABEL_ATTRIBUTE = 'data-track-label';
export const TRACK_SECTION_ATTRIBUTE = 'data-track-section';

/** 누르면 보낼 요소에 펼쳐 넣는 속성 */
export const trackAttrs = (target: string, label?: string): Record<string, string> => ({
  [TRACK_TARGET_ATTRIBUTE]: target,
  ...(label !== undefined && { [TRACK_LABEL_ATTRIBUTE]: label }),
});

/** 섹션 맨 바깥 요소에 펼쳐 넣는 속성. 화면에 들어오면 도달을 보내고, 안에서 누른 것에 섹션 이름을 붙입니다. */
export const trackSectionAttrs = (section: string): Record<string, string> => ({ [TRACK_SECTION_ATTRIBUTE]: section });
