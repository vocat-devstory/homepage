/**
 * 요소가 화면에 처음 들어오면 한 번 표시(클래스)를 붙입니다.
 * 표시가 붙은 요소는 모두 아래에서 위로 떠오르며 나타납니다(LandingView의 전역 스타일). 요소의 스타일이 움직임을 더할 수 있습니다.
 * 스크롤 위치에 따라 움직이지 않고, 들어오는 순간 정해진 시간 동안만 움직입니다.
 */

const REVEAL_ATTRIBUTE = 'data-reveal';
/**
 * 스크립트가 돌 때 <html>에 붙는 속성. 이 속성이 있을 때만 스크립트가 보여 줄 요소를 숨겨 둡니다.
 * 스크립트가 없으면 처음부터 다 보입니다.
 */
export const REVEAL_READY_ATTRIBUTE = 'data-reveal-ready';
/** 화면에 들어온 요소에 붙는 클래스. 스타일에서는 `.is-revealed`로 씁니다. */
const REVEALED_CLASS = 'is-revealed';

/** 요소가 화면에 들어온 뒤 언제 나타나기 시작하는지 */
export enum RevealTiming {
  /** 화면 아래에서 조금 올라온 뒤 */
  Default = 'default',
  /** 화면에 걸치자마자 */
  Early = 'early',
}

/** 화면 아래에서 이만큼 더 올라와야 표시가 붙습니다. */
const ROOT_MARGINS: Record<RevealTiming, string> = {
  [RevealTiming.Default]: '0px 0px -12% 0px',
  [RevealTiming.Early]: '0px',
};

/** 마크업에 펼쳐 넣는 속성 */
export const revealAttrs = (timing: RevealTiming = RevealTiming.Default): Record<string, string> => ({
  [REVEAL_ATTRIBUTE]: timing,
});

export function observeReveals(): void {
  Object.values(RevealTiming).forEach((timing) => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add(REVEALED_CLASS);
          observer.unobserve(entry.target);
        }),
      { rootMargin: ROOT_MARGINS[timing] },
    );
    document
      .querySelectorAll<HTMLElement>(`[${REVEAL_ATTRIBUTE}="${timing}"]`)
      .forEach((element) => observer.observe(element));
  });
}
