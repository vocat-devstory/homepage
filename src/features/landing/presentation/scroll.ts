/**
 * 스크롤 위치를 읽는 도우미(브라우저 전용). 화면을 움직이는 데는 쓰지 않고, 헤더 상태처럼 위치에 따른 표시만 바꿉니다.
 * 스크롤 이벤트는 하나만 듣고, 부르는 일은 프레임마다 한 번으로 묶습니다.
 */

type Listener = () => void;

const listeners = new Set<Listener>();
let scheduled = false;

const run = () => {
  scheduled = false;
  listeners.forEach((listener) => listener());
};

const schedule = () => {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(run);
};

/** 스크롤하거나 창 크기가 바뀔 때마다(프레임당 한 번) 부릅니다. 등록하자마자 한 번 부릅니다. */
export function onScroll(listener: Listener): void {
  if (listeners.size === 0) {
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
  }
  listeners.add(listener);
  schedule();
}

/** 첫 화면을 지났다고 보는 스크롤 위치(화면 높이 대비). 헤더의 다운로드 링크와 맨 위로 버튼이 이때부터 나옵니다. */
const PAST_HERO_RATIO = 0.7;

export const isPastHero = (): boolean => scrollY > innerHeight * PAST_HERO_RATIO;
