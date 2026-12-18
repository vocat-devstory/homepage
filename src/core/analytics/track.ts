import {
  AnalyticsEvent,
  AnalyticsParam,
  SCROLL_DEPTH_MARKS,
  SECTION_VIEW_SHARE,
  TRACK_LABEL_ATTRIBUTE,
  TRACK_SECTION_ATTRIBUTE,
  TRACK_TARGET_ATTRIBUTE,
} from './analytics';

/**
 * 누름, 스크롤 깊이, 섹션 도달을 GTM dataLayer로 보냅니다. 브라우저 스크립트에서만 씁니다.
 * GTM을 불러오지 않는 개발 중에도 dataLayer에는 쌓이므로 콘솔에서 `dataLayer`로 확인할 수 있습니다.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

type Params = Partial<Record<AnalyticsParam, string | number | undefined>>;

/** GTM 데이터 영역은 앞 이벤트의 값을 기억하므로, 이번 이벤트에 없는 값은 비워서 다른 이벤트에 섞이지 않게 합니다. */
const emptyParams: Params = Object.fromEntries(Object.values(AnalyticsParam).map((param) => [param, undefined]));

const push = (event: AnalyticsEvent, params: Params) => (window.dataLayer ??= []).push({ ...emptyParams, ...params, event });

const sectionOf = (element: Element) =>
  element.closest(`[${TRACK_SECTION_ATTRIBUTE}]`)?.getAttribute(TRACK_SECTION_ATTRIBUTE) ?? undefined;

/** element에서 일어난 누름을 보냅니다. 클릭이 아닌 동작(끌어서 넘기기, Enter로 제출 등)이나 누르기 전 상태가 필요한 것은 화면 스크립트가 직접 부릅니다. */
export const trackClick = (element: Element, target: string, label?: string): void => {
  push(AnalyticsEvent.Click, {
    [AnalyticsParam.ClickTarget]: target,
    [AnalyticsParam.ClickLabel]: label,
    [AnalyticsParam.SectionName]: sectionOf(element),
  });
};

/**
 * trackAttrs가 붙은 요소를 누르면 보냅니다. 요소의 동작이 누름을 막으면(끌고 난 뒤의 누름 등) 보내지 않도록 버블 단계에서 받습니다.
 * 비활성 버튼은 누름 자체가 일어나지 않아 보내지 않습니다.
 */
const trackClicks = () =>
  document.addEventListener('click', (event) => {
    const element = (event.target as Element | null)?.closest(`[${TRACK_TARGET_ATTRIBUTE}]`);
    if (!element) return;
    trackClick(element, element.getAttribute(TRACK_TARGET_ATTRIBUTE)!, element.getAttribute(TRACK_LABEL_ATTRIBUTE) ?? undefined);
  });

/** 화면 아래 끝이 페이지의 각 지점을 처음 지날 때 보냅니다. 스크롤해야 재므로, 스크롤할 것 없는 짧은 페이지는 보내지 않습니다. */
const trackScrollDepth = () => {
  const pending = [...SCROLL_DEPTH_MARKS];
  let scheduled = false;
  const measure = () => {
    scheduled = false;
    // 소수점 위치 때문에 맨 끝에서 100%가 모자라지 않도록 1px을 더합니다.
    const percent = ((scrollY + innerHeight + 1) / document.documentElement.scrollHeight) * 100;
    while (pending[0] !== undefined && percent >= pending[0]) {
      push(AnalyticsEvent.ScrollDepth, { [AnalyticsParam.PercentScrolled]: pending.shift() });
    }
    if (pending.length === 0) removeEventListener('scroll', schedule);
  };
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(measure);
  };
  addEventListener('scroll', schedule, { passive: true });
};

/** 보이는 비율을 이만큼씩 나눠 재서, 긴 섹션이 화면을 채워 가는 것도 놓치지 않습니다. */
const VISIBILITY_STEPS = 20;

/** trackSectionAttrs가 붙은 섹션마다, 처음 화면에 충분히 들어오면(SECTION_VIEW_SHARE) 한 번 보냅니다. */
const trackSectionViews = () => {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        const fillsScreen = entry.intersectionRect.height >= innerHeight * SECTION_VIEW_SHARE;
        if (!entry.isIntersecting || (entry.intersectionRatio < SECTION_VIEW_SHARE && !fillsScreen)) return;
        observer.unobserve(entry.target);
        push(AnalyticsEvent.SectionView, {
          [AnalyticsParam.SectionName]: entry.target.getAttribute(TRACK_SECTION_ATTRIBUTE)!,
        });
      }),
    { threshold: Array.from({ length: VISIBILITY_STEPS + 1 }, (_, step) => step / VISIBILITY_STEPS) },
  );
  document.querySelectorAll(`[${TRACK_SECTION_ATTRIBUTE}]`).forEach((section) => observer.observe(section));
};

export function setupTracking(): void {
  trackClicks();
  trackScrollDepth();
  trackSectionViews();
}
