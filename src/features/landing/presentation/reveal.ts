/**
 * 등장 애니메이션. 요소가 화면에 처음 들어올 때 한 번 아래에서 떠오릅니다.
 * 스크롤 위치에 따라 움직이지 않고, 들어오는 순간 정해진 시간 동안만 움직입니다.
 * 숨기고 떠오르는 스타일은 LandingView.astro의 전역 스타일에 있고, 아래 이름들을 그대로 씁니다.
 */

const REVEAL_ATTRIBUTE = 'data-reveal';
/** 이 속성이 <html>에 있을 때만 아직 안 보인 요소를 숨깁니다. 스크립트가 없으면 처음부터 다 보입니다. */
export const REVEAL_READY_ATTRIBUTE = 'data-reveal-ready';
const REVEALED_CLASS = 'is-revealed';

/** 마크업에 펼쳐 넣는 속성. `order`가 클수록 같이 들어온 요소보다 늦게 떠오릅니다. */
export const revealAttrs = (order = 0): Record<string, string> => ({ [REVEAL_ATTRIBUTE]: String(order) });

/** 화면 아래에서 이만큼 더 올라와야 떠오르기 시작합니다. */
const ROOT_MARGIN = '0px 0px -12% 0px';

export function observeReveals(): void {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add(REVEALED_CLASS);
        observer.unobserve(entry.target);
      }),
    { rootMargin: ROOT_MARGIN },
  );
  document.querySelectorAll<HTMLElement>(`[${REVEAL_ATTRIBUTE}]`).forEach((element) => {
    element.style.setProperty('--reveal-order', element.getAttribute(REVEAL_ATTRIBUTE) || '0');
    observer.observe(element);
  });
}
