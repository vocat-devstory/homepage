import { appTimings } from './app-behavior';

/**
 * 퀴즈 섹션 앱 화면의 TTS. 브라우저 음성 합성으로 단어와 뜻을 읽습니다. 브라우저 스크립트에서만 씁니다.
 * 읽을 글과 언어는 요소에서 가져옵니다(글자와 `lang` 속성).
 */

/**
 * macOS에 함께 깔린 장난감 목소리(쉰 목소리, 외계인, 노래 등)와 기계음 목소리(Eloquence, 옛 MacinTalk).
 * 언어만 정해 주면 브라우저가 이름순으로 이런 목소리(en-US는 Albert)를 고르기도 해서 뺍니다.
 */
const NOVELTY_VOICE =
  /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley)\b/;

/** 자연스러운 목소리일수록 큰 점수. Chrome의 Google 목소리, 고음질(Premium, Enhanced) 목소리, 기기 기본 목소리 순입니다. */
const voiceScore = (voice: SpeechSynthesisVoice) =>
  voice.name.startsWith('Google')
    ? 3
    : /Premium|Enhanced/i.test(`${voice.name} ${voice.voiceURI}`)
      ? 2
      : voice.default
        ? 1
        : 0;

const normalizeLanguage = (language: string) => language.replace('_', '-').toLowerCase();

/** 그 언어로 읽을 목소리. 같은 지역 말이 없으면 같은 언어 다른 지역 말을 씁니다. 고를 목소리가 없으면 브라우저에 맡깁니다. */
const voiceFor = (language: string): SpeechSynthesisVoice | undefined => {
  const wanted = normalizeLanguage(language);
  const voices = speechSynthesis.getVoices().filter((voice) => !NOVELTY_VOICE.test(voice.name));
  const exact = voices.filter((voice) => normalizeLanguage(voice.lang) === wanted);
  const sameLanguage = voices.filter((voice) => normalizeLanguage(voice.lang).split('-')[0] === wanted.split('-')[0]);
  const candidates = exact.length > 0 ? exact : sameLanguage;
  return candidates.sort((a, b) => voiceScore(b) - voiceScore(a))[0];
};

// 목소리 목록은 늦게 채워지므로 미리 불러 둡니다.
if ('speechSynthesis' in window) speechSynthesis.getVoices();

/** 브라우저가 읽기를 끝내기 전에 치워 버리지 않도록 읽는 동안 붙잡아 둡니다. */
let current: SpeechSynthesisUtterance | undefined;

/** 읽고 있는 것을 멈춥니다. */
export const stopSpeaking = (): void => {
  current = undefined;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
};

/**
 * 요소의 글자를 그 요소의 언어로 읽습니다. 읽던 것은 멈추고 새로 읽습니다.
 * 다 읽거나 멈추면 끝납니다. 브라우저가 읽지 못하면 읽은 셈 치고 잠깐 기다립니다.
 */
export const speak = (element: HTMLElement): Promise<void> => {
  const text = element.textContent?.trim() ?? '';
  if (!('speechSynthesis' in window) || !text) {
    return new Promise((resolve) => window.setTimeout(resolve, appTimings.speak));
  }
  stopSpeaking();
  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = element.closest<HTMLElement>('[lang]')?.lang ?? '';
    const voice = voiceFor(utterance.lang);
    if (voice) utterance.voice = voice;
    const finish = () => {
      if (current === utterance) current = undefined;
      resolve();
    };
    utterance.onend = finish;
    // 멈춰서 끊긴 게 아니라 읽지 못한 것(목소리가 없는 등)이면 읽은 셈 치고 잠깐 기다립니다.
    utterance.onerror = (event) =>
      event.error === 'interrupted' || event.error === 'canceled' ? finish() : window.setTimeout(finish, appTimings.speak);
    current = utterance;
    speechSynthesis.speak(utterance);
  });
};
