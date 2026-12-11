import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { QuizMode } from '../domain/quiz-mode';
import type { LandingMessages } from './landing-messages';

export const ko: LandingMessages = {
  meta: {
    title: 'VoCat - 나만의 단어장',
    description:
      'VoCat은 단어마다 잊어버리기 직전에 복습을 잡아 주는 단어장 앱이에요. 뜻 자동 완성, 네 가지 퀴즈, 오프라인 사용, 구글 드라이브 백업을 지원해요.',
  },
  header: {
    themeToggle: '라이트/다크 모드 전환',
    languageMenu: '언어',
  },
  stores: {
    [Store.AppStore]: { action: '다운로드', name: 'App Store' },
    [Store.GooglePlay]: { action: '다운로드', name: 'Google Play' },
  },
  hero: {
    titleLines: ['잊어버리기 직전에,', '다시 보여줄게요.'],
    lead: 'VoCat은 단어마다 언제 잊어버릴지 계산해서, 딱 그때 다시 꺼내 줘요. 그래서 외운 단어가 오래 남아요.',
    word: 'ephemeral',
    meaning: '덧없는, 금방 사라지는',
    retention: '기억률 {value}%',
    day: '{value}일째',
    reviewHint: '단어를 누르면 지금 복습해요.',
    reviewButton: '지금 복습하기',
    withReview: 'VoCat으로 복습할 때',
    withoutReview: '복습하지 않을 때',
    target: '목표 기억률 {value}%',
    chartDescription:
      '복습하지 않으면 기억률은 계속 떨어집니다. 목표 기억률에 닿을 때마다 복습하면 다시 올라가고, 다음 복습까지의 간격이 점점 길어집니다.',
    replay: '처음부터 다시 보기',
  },
  autofill: {
    title: '단어만 쓰세요. 뜻은 채워 드려요.',
    body: '단어를 입력하고 자동 완성을 누르면 뜻, 품사, 동의어가 들어가요. 사진과 예문, 설명은 원하는 만큼 더할 수 있어요.',
    wordLabel: '단어',
    action: '자동 완성',
    reset: '지우기',
    fieldLabels: {
      meaning: '뜻',
      partOfSpeech: '품사',
      synonyms: '동의어',
    },
    samples: [
      { word: 'serendipity', meaning: '뜻밖의 행운, 우연한 발견', partOfSpeech: '명사', synonyms: 'chance, fluke' },
      { word: 'resilient', meaning: '회복력 있는, 잘 버티는', partOfSpeech: '형용사', synonyms: 'tough, hardy' },
      { word: 'procrastinate', meaning: '미루다, 꾸물거리다', partOfSpeech: '동사', synonyms: 'delay, postpone' },
    ],
  },
  quiz: {
    title: '외우는 방법은 네 가지예요.',
    body: '카드를 넘기고, 보기에서 고르고, 직접 써 보고, 듣기만 해도 돼요. 틀린 단어만 모아 다시 풀 수 있어요.',
    modes: {
      [QuizMode.Flashcard]: { name: '플래시카드', description: '카드를 넘기며 아는 단어와 모르는 단어를 나눠요.' },
      [QuizMode.MultipleChoice]: { name: '객관식', description: '보기 네 개 가운데 맞는 단어를 골라요.' },
      [QuizMode.Dictation]: { name: '받아쓰기', description: '뜻을 보고 철자를 직접 써요.' },
      [QuizMode.Blinker]: { name: '깜빡이', description: '단어와 뜻을 계속 보여주고 읽어 줘요. 버스에서도, 운동하면서도.' },
    },
    words: [
      { word: 'abundant', meaning: '풍부한' },
      { word: 'reluctant', meaning: '마지못한, 꺼리는' },
      { word: 'vivid', meaning: '생생한' },
      { word: 'diligent', meaning: '성실한, 부지런한' },
    ],
    flashcard: {
      flip: '눌러서 뜻 보기',
      know: '알아요',
      dontKnow: '몰라요',
    },
    multipleChoice: {
      prompt: '뜻에 맞는 단어를 고르세요.',
    },
    dictation: {
      prompt: '뜻을 보고 단어를 써 보세요.',
      placeholder: '영어 단어',
      check: '확인',
      wrong: '정답: {answer}',
      correct: '맞았어요!',
      next: '다음 단어',
    },
    blinker: {
      caption: '단어와 뜻이 번갈아 나와요. 앱에서는 소리로도 읽어 줘요.',
    },
  },
  ownership: {
    title: '인터넷이 없어도 되고, 단어장은 내 거예요.',
    points: {
      [OwnershipPoint.Offline]: { title: '오프라인', body: '인터넷이 없어도 앱을 그대로 쓸 수 있어요.' },
      [OwnershipPoint.Unlimited]: { title: '단어 수 제한 없음', body: '단어장과 단어를 원하는 만큼 만들어요.' },
      [OwnershipPoint.Import]: { title: '엑셀, 구글 시트에서 가져오기', body: '만들어 둔 단어 목록을 CSV로 한 번에 넣어요.' },
      [OwnershipPoint.Backup]: {
        title: '구글 드라이브 백업과 동기화',
        body: '버튼 한 번으로 백업하고, 휴대폰과 태블릿의 단어장을 맞춰요.',
      },
      [OwnershipPoint.Share]: { title: '단어장 공유', body: '친구에게 단어장을 보내 함께 공부해요.' },
    },
  },
  reviews: {
    title: '먼저 써 본 사람들의 말',
    summary: 'App Store와 Google Play에 남은 리뷰 {count}개, 평균 별점 {average}',
  },
  closing: {
    title: '오늘 모르는 단어 하나부터 적어 보세요.',
    body: '무료로 내려받을 수 있어요. 고양이 네로가 기다리고 있어요.',
  },
  footer: {
    contact: '문의',
  },
};
