import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { QuizMode } from '../domain/quiz-mode';
import { AppScreen } from '../domain/app-screen';
import type { LandingMessages } from './landing-messages';

export const ko: LandingMessages = {
  meta: {
    title: 'VoCat - 나만의 단어장',
    description:
      'VoCat은 모르는 단어를 적어 두면 위젯과 알림으로 자꾸 보여 주고, FSRS로 까먹기 직전에 다시 물어보는 단어장 앱이에요. 네 가지 퀴즈, 단어 수 제한 없음, 오프라인 사용, 구글 드라이브 백업을 지원해요.',
  },
  header: {
    themeToggle: '라이트/다크 모드 전환',
    languageMenu: '언어',
    download: '앱 받기',
  },
  stores: {
    [Store.AppStore]: { action: '다운로드', name: 'App Store' },
    [Store.GooglePlay]: { action: '다운로드', name: 'Google Play' },
  },
  hero: {
    titleLines: ['모르는 단어,', '적어만 두세요.', '까먹기 전에', '다시 보여 줄게요.'],
    lead: '수업에서, 책에서, 드라마에서 본 모르는 단어를 VoCat에 적어 두세요. 위젯과 알림으로 자꾸 보여 주고, 까먹을 때쯤 다시 물어봐요.',
    screenAlt: 'VoCat 소개 화면. itinerary가 점점 흐려지다가 형광펜과 함께 다시 나타나고, 아래에 까먹을 때쯤 다시 보여 주는 단어장이라고 쓰여 있어요',
    banner: {
      word: 'itinerary',
      meaning: '여행 일정표',
      taglineLines: ['까먹을 때쯤', '다시 보여 주는 단어장'],
    },
  },
  capture: {
    title: '단어장에 적어 놓고, 다시 안 보잖아요.',
    body: '적어 두는 건 쉬운데, 다시 펴 보는 게 어렵죠. VoCat은 적어 둔 단어를 알아서 다시 보여 줘요. 엑셀이나 구글 시트에 모아 둔 단어도 한 번에 넣을 수 있어요.',
  },
  forgetting: {
    title: '까먹을 때쯤 다시 물어봐요.',
    body: 'VoCat은 FSRS라는 복습 알고리즘으로 단어마다 언제 까먹을지 계산해요. 까먹기 직전에 다시 물어보고, 잘 기억할수록 다음 복습은 점점 뒤로 미뤄져요. 이미 아는 단어에 시간을 쓰지 않아도 돼요.',
    learned: '외운 날',
    review: '복습 {value}',
    interval: '{value}일 뒤',
  },
  wordReport: {
    title: '전부 다시 볼 필요 없어요.',
    body: '단어, 뜻, 품사, 예문을 따로 기억해서 헷갈리는 것만 다시 물어봐요. 뜻은 아는데 철자가 안 떠오르면, 철자만 다시 나와요.',
    screenAlt: 'allocate의 FSRS 학습 기록. 단어 기억률 99%, 뜻 93%, 품사 91%, 예문 89%처럼 항목마다 기억률과 다음 복습일이 있고, 펼친 뜻 항목에 망각 곡선과 다음 복습일 12월 20일이 보이는 화면',
  },
  quiz: {
    title: '외웠는지는 풀어 보면 알아요.',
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
  glance: {
    title: '앱을 안 열어도 단어가 보여요.',
    body: '폰을 볼 때마다 적어 둔 단어가 눈에 들어와요. 따로 시간을 내지 않아도 자꾸 보게 돼요.',
    items: {
      [AppScreen.HomeWidget]: {
        title: '홈 화면 위젯',
        body: '고른 단어장의 단어를 뜻, 품사, 예문과 함께 띄워요. 바뀌는 주기도 정할 수 있어요.',
        screenAlt: '홈 화면 위젯에 renovate, 동사, 개조하다, 보수하다와 예문이 보이는 화면',
      },
      [AppScreen.LockScreen]: {
        title: '잠금화면과 단어 알림',
        body: '잠금화면 위젯에 단어를 띄우고, 15분부터 원하는 간격으로 단어 알림을 보내요.',
        screenAlt: '잠금화면에 reimburse, 환급하다, 배상하다 단어 알림과 liability 잠금화면 위젯이 보이는 화면',
      },
    },
  },
  ownership: {
    title: '제한 없이, 인터넷 없이, 어떤 언어든.',
    points: {
      [OwnershipPoint.Unlimited]: { title: '단어 수 제한 없음', body: '단어장과 단어를 원하는 만큼 만들어요.' },
      [OwnershipPoint.Offline]: { title: '오프라인', body: '인터넷이 없어도 앱을 그대로 쓸 수 있어요.' },
      [OwnershipPoint.Languages]: { title: '{count}개 언어', body: '영어, 일본어, 중국어는 물론이고, 어떤 언어로 본 단어든 적어 둘 수 있어요.' },
      [OwnershipPoint.Backup]: {
        title: '구글 드라이브 백업과 동기화',
        body: '버튼 한 번으로 백업하고, 휴대폰과 태블릿의 단어장을 맞춰요.',
      },
      [OwnershipPoint.Share]: { title: '단어장 공유', body: '친구에게 단어장을 보내 함께 공부해요.' },
    },
  },
  features: {
    title: '매일 조금씩, 끊기지 않게.',
    items: {
      [AppScreen.Calendar]: {
        title: '외운 날이 달력에 쌓여요.',
        body: '날짜를 누르면 그날 넣은 단어가 나와요. 그날 단어만 골라 퀴즈를 풀 수도 있어요.',
        screenAlt: '12월 달력에 날마다 넣은 단어 수가 표시되고, 11일에 넣은 단어 목록이 보이는 화면',
      },
      [AppScreen.QuizPraise]: {
        title: '100점 맞으면 고양이가 칭찬해 줘요.',
        body: '점수에 따라 고양이가 건네는 말이 달라져요. 다 맞히면 듣는 한마디가 은근히 기다려져요.',
        screenAlt: '플래시 카드 퀴즈 10문제를 모두 맞혀 100점이 나오고, 고양이가 "내 집사는 완벽하다냥!"이라고 말하는 화면',
      },
      [AppScreen.Statistics]: {
        title: '오늘 복습할 단어를 알려 줘요.',
        body: '평균 기억률과 앞으로의 복습 일정을 한눈에 봐요. 오늘 할 몫만 하면 돼요.',
        screenAlt: '평균 기억률 95.6%, 오늘 복습 2개, 날짜별 학습량과 복습 일정 그래프가 있는 학습 통계 화면',
      },
      [AppScreen.DarkMode]: {
        title: '밤에도 눈부시지 않게.',
        body: '고양이 말고 강아지 넬 테마도 있어요. 테마마다 어두운 버전이 있어서 불 끄고 침대에서 외워도 괜찮아요.',
        screenAlt: '강아지 넬 테마의 블랙 버전으로 본 단어장 목록. 단어장마다 강아지가 얼굴을 내밀고 있는 화면',
      },
    },
  },
  reviews: {
    title: '광고보다 리뷰를 믿으세요.',
    summary: 'App Store와 Google Play에 남은 리뷰 {count}개, 평균 별점 {average}',
  },
  closing: {
    title: '오늘 본 모르는 단어, 지금 적어 두세요.',
    body: '무료로 시작하세요. 적어 두기만 하면, 다시 보여 주는 건 VoCat이 해요.',
  },
  footer: {
    contact: '문의',
  },
};
