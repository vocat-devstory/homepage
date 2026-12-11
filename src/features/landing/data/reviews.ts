import { Store } from '@core/config/external-links';
import { FALLBACK_LOCALE, Locale } from '@core/i18n/locale';
import type { Review, ReviewSummary } from '../domain/review';

/**
 * 출처: store_manager/data/review/vocat 의 app_store_reviews.json, play_store_reviews.json.
 * 별점 5점 리뷰 가운데 골랐고, 본문은 원문 그대로입니다.
 */
export const reviews: readonly Review[] = [
  {
    store: Store.AppStore,
    author: '풍미가득 피자',
    title: '진짜 레전드 앱',
    body: '아니 진짜 4년동안 플래시카드 앱은 이것만 쓸정도로 너무 좋음 이건 진짜 너무 좋음 진짜 내가 원하고 필요한 기능만 있고 앱 디자인도 너무 깔끔하고 시험기간에 초췌한 나에게 저 고양이가 칭찬해주면 은근 기분 조아짐. 진짜 이걸 무료로 쓰게 해주신 개발자님 개큰감사드립니다.....💓💓',
    locale: Locale.Ko,
    date: '2026-10-16',
  },
  {
    store: Store.AppStore,
    author: 'homeless19',
    title: '단어 암기앱 중 세계 1위',
    body: '단어 암기라는 행위 특성 상 반복학습이 어마하게 중요한데 거기에 정말 특화되어있어 학습에 큰 도움이 되었네요 🥰',
    locale: Locale.Ko,
    date: '2026-11-08',
  },
  {
    store: Store.GooglePlay,
    author: '유진',
    body: '너무 잘 쓰고 있어요! 네이버 사전으로 바로 연결되는 것도 좋고, 단어만 입력하면 자동으로 뜻, 품사, 유의어 등등 연동돼서 입력되는 게 정말 편합니다. 👍',
    locale: Locale.Ko,
    date: '2026-11-22',
  },
  {
    store: Store.AppStore,
    author: '안냐세요 사람임댜',
    title: '아니 이거 진짜 짱이에요...',
    body: '아니 아니 열분들 이거 안 써봤으면 꼭!!!!!!!!!!!!써보세요!!!!!진짜 교내에서 크게 영단어 시험 볼 때마다 이걸로 공부하는데 시험 문제 단어가 랜덤으로 100개 거든요?근데....맨날 95점 이상 맞는것 같아요!!!!완전 강추!!!',
    locale: Locale.Ko,
    date: '2026-11-04',
  },
  {
    store: Store.AppStore,
    author: '섭종해',
    title: '2년동안 너무 잘 쓰고 있어요',
    body: '대학교 1학년때부터 편입 준비 중인 지금까지 너무 잘 쓰고 있어요! 조금씩 업데이트 되는걸 보면서 저도 덩달아 성장해가는 기분이 나요!',
    locale: Locale.Ko,
    date: '2026-11-18',
  },
  {
    store: Store.AppStore,
    author: '크넹',
    title: '미친 어플',
    body: '미쳤습니다 기능이 미쳤습니다\n디자인도 깔끔한게 미쳤습니다\n엑셀로 다량 기입도 가능합니다\n기입한 단어를 수정버튼을 눌러 확인을 누르면 사전에 있는 품사와 뜻을 더 추가해줍나다\n처음으로 어플 리뷰를 적습니다\n개발자님 돈 많이 버시고 복받으세요',
    locale: Locale.Ko,
    date: '2026-08-18',
  },
  {
    store: Store.GooglePlay,
    author: '여우별',
    body: '고양이 컨셉이 너무 귀여워서 단어 외우기 싫어도 할 맛 나용!단어를 하나하나 입력해서 사용하고 있는데 조작법이 간단해서 입력하는 시간도 얼마 안걸리고 좋네요~~',
    locale: Locale.Ko,
    date: '2026-09-18',
  },
  {
    store: Store.AppStore,
    author: '하늘바람그리고별',
    title: '이 어플 쓴지도 삼년이상 됐나 ???',
    body: '아무튼 중국유학할때부터 지금까지 이 어플만 고집해서 쓰고 있어요 피드백도 빠르고 쓰기에 불만없게 무엇보다도 거의무료로 거의 모든기능을 다쓸수 있게 해주셔서 감사합니다 ㅜㅜ 정말 감사드리고싶다라는 말을 전하고싶어서요 항상 행복하시고 건승하시길 바랄께요 !!',
    locale: Locale.Ko,
    date: '2026-08-31',
  },
  {
    store: Store.AppStore,
    author: '에또또',
    title: '최고의 단어장 어플리케이션',
    body: '앱 리뷰 정말 안남기는데, 이 어플 너무너무 좋고, 제 어휘력 향상에 큰 도움이 되어서 리뷰 남깁니다!!! 직관적인 ui에 정말 손쉬운 사용법...! 이보다 좋은 단어장어플은 저에겐 없었어요 개발해주셔서 감사합니다 ㅠㅠ',
    locale: Locale.Ko,
    date: '2026-12-08',
  },

  {
    store: Store.GooglePlay,
    author: 'Julia M.',
    body: 'By far the best vocabulary app! It’s super easy to use, automatically translates your own vocabulary cards, and the cute cat design makes learning really fun. Flashcards can be created directly in the app or easily imported from Google. Highly recommended!',
    locale: Locale.En,
    date: '2026-01-30',
  },
  {
    store: Store.AppStore,
    author: 'claire.lu',
    title: 'Amazing!',
    body: 'This is truly amazing! I’m looking for an app can manually input vocabulary and create flash card. Accidentally came across this and it is perfect. Exactly what I need. And the interface is minimal with little distractions while being super cute.',
    locale: Locale.En,
    date: '2026-05-07',
  },
  {
    store: Store.GooglePlay,
    author: 'Miomi R.',
    body: "I'm really obsessed with this app!! Very easy to use. I have in my dictionaries more than 8k words! Recommend it for everyone.",
    locale: Locale.En,
    date: '2026-07-17',
  },
  {
    store: Store.GooglePlay,
    author: 'Timbar',
    body: "Literally the best free vocabulary app out there. Thank you so much for your work, I can't imagine my life without it now! The training is extremely useful and has helped me in preparation for exams. 🤍🤍🤍",
    locale: Locale.En,
    date: '2026-02-24',
  },
  {
    store: Store.AppStore,
    author: 'Bayoikal 02',
    title: 'Great for word loving explorers',
    body: 'I personally use this for keeping up and organizing my fiction writing projects for my words and terminology. Very much liking the interface and effort put into this. I have no complaints and this is one of my most frequently used apps.',
    locale: Locale.En,
    date: '2026-07-12',
  },
  {
    store: Store.GooglePlay,
    author: 'Ivanna P.',
    body: "guys this is the best app, honestly. I'm so grateful that I have the opportunity to customise everything how I want. I never leave comments in play store, but this app is exactly what I was looking for. Thank you soooooooooo muuuuch!!!!",
    locale: Locale.En,
    date: '2026-09-27',
  },
  {
    store: Store.AppStore,
    author: 'Dyos13',
    title: 'Wonderful app',
    body: 'Has everything you need to crate your own dictionary. Very convenient and easy to use and not to mention the cat theme is really cute! Thank you!',
    locale: Locale.En,
    date: '2026-07-27',
  },
  {
    store: Store.GooglePlay,
    author: 'Lilit M.',
    body: 'Great learning tool even free version is great for learning new words. It gives you full control over the learning environment within it. I just love it !!!',
    locale: Locale.En,
    date: '2026-09-18',
  },
  {
    store: Store.GooglePlay,
    author: 'Sa B.',
    body: 'Incredibly useful, convenient and well made app. For me it is undoubtely the best of its kind. Thanks a lot.',
    locale: Locale.En,
    date: '2026-03-01',
  },
];

/** 같은 출처 파일 두 개의 리뷰 전체(App Store 1,432개 + Google Play 3,118개)를 합친 값 */
export const reviewSummary: ReviewSummary = {
  count: 4550,
  averageRating: 4.68,
  asOf: '2026-12-11',
};

/** 그 언어로 쓰인 리뷰. 아직 없는 언어라면 대체 언어의 리뷰를 보여줍니다. */
export const reviewsFor = (locale: Locale): readonly Review[] => {
  const own = reviews.filter((review) => review.locale === locale);
  return own.length > 0 ? own : reviews.filter((review) => review.locale === FALLBACK_LOCALE);
};
