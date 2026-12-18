import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { Familiar, QuizMode } from '../domain/quiz-mode';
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
    download: '앱 다운로드',
  },
  backToTop: '맨 위로',
  stores: {
    [Store.AppStore]: { action: '다운로드', name: 'App Store' },
    [Store.GooglePlay]: { action: '다운로드', name: 'Google Play' },
  },
  hero: {
    titleLines: ['보다 보면 외워지는,', '나만의 단어장'],
    lead: '단어 수 제한 없이, 효율적으로 공부하세요.',
    screenAlt: 'VoCat 소개 화면. itinerary가 점점 흐려지다가 형광펜과 함께 다시 나타나고, 아래에 까먹을 때쯤 다시 보여줄게요라고 쓰여 있어요',
    banner: {
      word: 'itinerary',
      meaning: '여행 일정표',
      taglineLines: ['까먹을 때쯤', '다시 보여줄게요'],
    },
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
    body: '단어, 뜻, 품사, 예문을 따로 기억해서 헷갈리는 것만 다시 물어봐요. 항목마다 기억률과 다음 복습일이 따로 있어서, 단어는 확실히 외웠어도 뜻이 흐릿하면 뜻 복습이 더 빨리 돌아와요.',
    screenAlt: 'allocate의 FSRS 학습 기록. 단어 기억률 99%, 뜻 93%, 품사 91%, 예문 89%처럼 항목마다 기억률과 다음 복습일이 있고, 펼친 뜻 항목에 망각 곡선과 다음 복습일 12월 20일이 보이는 화면',
  },
  quiz: {
    title: '다양한 퀴즈를 풀다 보면 외워져요.',
    body: '카드를 넘기고, 보기에서 고르고, 직접 써 보고, 듣기만 해도 돼요. 틀린 단어만 모아 다시 풀 수 있어요.',
    tryHint: '클릭하여 직접 사용해 보세요.',
    modes: {
      [QuizMode.Flashcard]: { name: '플래시카드', description: '카드를 넘기며 아는 단어와 모르는 단어를 나눠요.' },
      [QuizMode.MultipleChoice]: { name: '객관식', description: '보기 네 개 가운데 맞는 단어를 골라요.' },
      [QuizMode.Dictation]: { name: '받아쓰기', description: '뜻을 보고 철자를 직접 써요.' },
      [QuizMode.Blinker]: { name: '깜빡이', description: '단어와 뜻을 계속 보여주고 읽어 줘요. 버스에서도, 운동하면서도.' },
    },
    app: {
      vocabulary: '토익 필수 단어',
      words: [
        { word: 'abundant', pos: '형용사', meanings: ['풍부한', '많은'] },
        { word: 'reluctant', pos: '형용사', meanings: ['마지못한', '꺼리는'] },
        { word: 'vivid', pos: '형용사', meanings: ['생생한', '선명한'] },
        { word: 'diligent', pos: '형용사', meanings: ['성실한', '부지런한'] },
      ],
      languages: { word: 'en-US', meaning: 'ko-KR' },
      nero: '네로',
      guides: {
        [QuizMode.Flashcard]: '아는 단어면 오른쪽(🙆‍♂️), 모르면 왼쪽(🙅‍♀️)으로 스와이프해라냥',
        [QuizMode.MultipleChoice]: '뜻에 해당하는 단어를 선택해라냥',
        [QuizMode.Dictation]: '대소문자, 특수문자 및 괄호속 문자열을 무시하고 채점한다냥',
        [QuizMode.Blinker]: '하단에 재생 버튼을 누르면 전체 단어를 읽어주겠다냥! 단어를 수정하고 싶으면 단어를 꾹 눌러봐라냥',
      },
      familiar: {
        [Familiar.Unmarked]: { label: '미분류 단어', toast: '마크 해제' },
        [Familiar.Familiar]: { label: '외운 단어', toast: '외운 단어로 표시' },
        [Familiar.Unfamiliar]: { label: '헷갈리는 단어', toast: '헷갈리는 단어로 표시' },
      },
      dictationHint: '단어를 입력해 주세요.',
      right: '정답',
      wrong: '오답',
      buttons: {
        dontKnow: '모르는 단어',
        know: '아는 단어',
        rewind: '이전 카드 불러오기',
        previous: '이전으로 이동',
        next: '다음으로 이동',
        submit: '제출',
        retry: '다시하기',
        speak: '단어 읽기',
        showAnswer: '정답 보기',
        play: '재생',
        pause: '일시 정지',
      },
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
      [OwnershipPoint.Import]: { title: '엑셀, 구글 시트, CSV로 추가', body: '엑셀이나 구글 시트, CSV 파일에 모아 둔 단어를 한 번에 손쉽게 넣어요.' },
      [OwnershipPoint.Offline]: { title: '오프라인 지원', body: '인터넷이 없어도 앱을 그대로 쓸 수 있어요.' },
      [OwnershipPoint.Languages]: { title: '{count}개 언어 지원', body: '영어, 일본어, 중국어는 물론이고, 어떤 언어로 본 단어든 적어 둘 수 있어요.' },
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
  },
  closing: {
    title: '오늘 본 모르는 단어, 지금 적어 두세요.',
    body: '무료로 시작하세요. 적어 두기만 하면, 다시 보여 주는 건 VoCat이 해요.',
  },
  footer: {
    contact: '문의',
  },
};
