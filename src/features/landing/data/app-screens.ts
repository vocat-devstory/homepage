import { Locale } from '@core/i18n/locale';
import type { ImageMetadata } from 'astro';
import { AppScreen } from '../domain/app-screen';
import enCalendar from '../assets/screens/en/calendar.png';
import enQuizPraise from '../assets/screens/en/quiz-praise.png';
import enDarkMode from '../assets/screens/en/dark-mode.png';
import enStatistics from '../assets/screens/en/statistics.png';
import enWordList from '../assets/screens/en/word-list.png';
import enHomeWidget from '../assets/screens/en/home-widget.png';
import enLockScreen from '../assets/screens/en/lock-screen.png';
import enWordReport from '../assets/screens/en/word-report.png';
import koCalendar from '../assets/screens/ko/calendar.png';
import koQuizPraise from '../assets/screens/ko/quiz-praise.png';
import koDarkMode from '../assets/screens/ko/dark-mode.png';
import koStatistics from '../assets/screens/ko/statistics.png';
import koWordList from '../assets/screens/ko/word-list.png';
import koHomeWidget from '../assets/screens/ko/home-widget.png';
import koLockScreen from '../assets/screens/ko/lock-screen.png';
import koWordReport from '../assets/screens/ko/word-report.png';

/**
 * 언어별 앱 화면.
 * 출처: VoCat Dev 앱(iPhone 시뮬레이터)에 촬영용 단어장을 넣고 앱 언어를 바꿔 가며 찍었습니다.
 * 위젯과 잠금화면은 기기 언어도 함께 바꿔 찍고, 위젯 이름의 'Dev'와 상태 바의 통신사 이름은 지웠습니다.
 */
export const appScreens: Record<Locale, Record<AppScreen, ImageMetadata>> = {
  [Locale.Ko]: {
    [AppScreen.WordList]: koWordList,
    [AppScreen.Calendar]: koCalendar,
    [AppScreen.QuizPraise]: koQuizPraise,
    [AppScreen.Statistics]: koStatistics,
    [AppScreen.DarkMode]: koDarkMode,
    [AppScreen.WordReport]: koWordReport,
    [AppScreen.HomeWidget]: koHomeWidget,
    [AppScreen.LockScreen]: koLockScreen,
  },
  [Locale.En]: {
    [AppScreen.WordList]: enWordList,
    [AppScreen.Calendar]: enCalendar,
    [AppScreen.QuizPraise]: enQuizPraise,
    [AppScreen.Statistics]: enStatistics,
    [AppScreen.DarkMode]: enDarkMode,
    [AppScreen.WordReport]: enWordReport,
    [AppScreen.HomeWidget]: enHomeWidget,
    [AppScreen.LockScreen]: enLockScreen,
  },
};
