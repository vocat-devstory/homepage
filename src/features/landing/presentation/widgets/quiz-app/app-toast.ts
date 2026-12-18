import { appTimings } from './app-behavior';

/**
 * 앱 토스트(Toast.show). 앱 화면마다 하나 있는 토스트 자리(TOAST_AREA_ATTRIBUTE)에 토스트를 띄우고 잠시 뒤 치웁니다.
 * 앱 AnimTransOpacity처럼 아래에서 올라오며 나타나고, 내려가며 사라집니다. 새 토스트가 오면 떠 있던 것은 사라지기 시작합니다.
 * 누르면 바로 사라집니다. 브라우저 스크립트에서만 씁니다.
 */

export const TOAST_AREA_ATTRIBUTE = 'data-app-toast-area';

/** 토스트 하나에 붙는 클래스. 모양은 토스트 자리를 둔 QuizApp에서 정합니다. */
export const TOAST_CLASS = 'app-toast';

/** 사라지는 중인 토스트에 붙는 속성. 사라지는 애니메이션이 이 속성으로 돌고, 끝나면 토스트를 지웁니다. */
const LEAVING_ATTRIBUTE = 'data-leaving';

const hideTimers = new WeakMap<HTMLElement, number>();

const dismiss = (toast: HTMLElement) => {
  if (toast.hasAttribute(LEAVING_ATTRIBUTE)) return;
  window.clearTimeout(hideTimers.get(toast));
  toast.setAttribute(LEAVING_ATTRIBUTE, '');
  toast.addEventListener('animationend', () => toast.remove(), { once: true });
};

const areaOf = (root: HTMLElement) => root.querySelector<HTMLElement>(`[${TOAST_AREA_ATTRIBUTE}]`);

/** root 안에 떠 있는 토스트를 모두 치웁니다. */
export const hideToasts = (root: HTMLElement): void =>
  areaOf(root)?.querySelectorAll<HTMLElement>(`.${TOAST_CLASS}`).forEach(dismiss);

/** root 안의 토스트 자리에 text를 띄웁니다. */
export const showToast = (root: HTMLElement, text: string): void => {
  const area = areaOf(root);
  if (!area) return;
  hideToasts(root);
  const toast = document.createElement('p');
  toast.className = TOAST_CLASS;
  toast.textContent = text;
  toast.addEventListener('click', () => dismiss(toast));
  area.append(toast);
  hideTimers.set(
    toast,
    window.setTimeout(() => dismiss(toast), appTimings.toast - appTimings.toastFade),
  );
};
