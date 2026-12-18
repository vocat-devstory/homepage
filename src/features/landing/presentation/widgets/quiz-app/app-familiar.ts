import { Familiar, nextFamiliar } from '../../../domain/quiz-mode';
import type { LandingMessages } from '../../../i18n';
import { FAMILIAR_ATTRIBUTE, PAW_WORD_ATTRIBUTE } from './app-behavior';
import { playSound, SoundEffect } from './app-sound';
import { showToast } from './app-toast';

/**
 * 발바닥 버튼(앱 FamiliarMarkButton)의 단어 표시. 단어마다 표시가 하나라서, 한 퀴즈에서 바꾸면 네 퀴즈의 같은 단어 발바닥이 함께 바뀝니다.
 * 누르면 다음 표시로 바뀌고, 토스트와 효과음이 나옵니다. 브라우저 스크립트에서만 씁니다.
 */

type FamiliarMessages = LandingMessages['quiz']['app']['familiar'];

/** 앱 화면 맨 바깥 요소에 붙는, 발바닥 이름과 토스트 문구(JSON) */
export const FAMILIAR_MESSAGES_ATTRIBUTE = 'data-familiar-messages';

const familiars = new Map<string, Familiar>();
const familiarOf = (word: string) => familiars.get(word) ?? Familiar.Unmarked;

const rootOf = (paw: HTMLElement) => paw.closest<HTMLElement>(`[${FAMILIAR_MESSAGES_ATTRIBUTE}]`)!;
const messagesOf = (root: HTMLElement): FamiliarMessages =>
  JSON.parse(root.getAttribute(FAMILIAR_MESSAGES_ATTRIBUTE)!) as FamiliarMessages;

/** 발바닥에 그 단어의 표시 색과 이름을 입힙니다. */
const paint = (paw: HTMLElement) => {
  const familiar = familiarOf(paw.getAttribute(PAW_WORD_ATTRIBUTE)!);
  const label = messagesOf(rootOf(paw))[familiar].label;
  paw.setAttribute(FAMILIAR_ATTRIBUTE, familiar);
  paw.setAttribute('aria-label', label);
  paw.title = label;
};

/** 발바닥이 가리키는 단어를 바꿉니다. 지금 보이는 문제가 바뀔 때 씁니다. */
export const bindPaw = (paw: HTMLElement, word: string): void => {
  paw.setAttribute(PAW_WORD_ATTRIBUTE, word);
  paint(paw);
};

/** root 안의 발바닥을 누르면 표시를 바꾸게 합니다. */
export const setupFamiliarMarks = (root: HTMLElement): void =>
  root.addEventListener('click', (event) => {
    const paw = (event.target as Element).closest<HTMLElement>(`[${PAW_WORD_ATTRIBUTE}]`);
    if (!paw) return;
    const word = paw.getAttribute(PAW_WORD_ATTRIBUTE)!;
    const familiar = nextFamiliar[familiarOf(word)];
    familiars.set(word, familiar);
    root.querySelectorAll<HTMLElement>(`[${PAW_WORD_ATTRIBUTE}="${CSS.escape(word)}"]`).forEach(paint);
    showToast(root, messagesOf(root)[familiar].toast);
    playSound(SoundEffect.Mark);
  });
