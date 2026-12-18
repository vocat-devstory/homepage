import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { Familiar, QuizMode } from '../domain/quiz-mode';
import { AppScreen } from '../domain/app-screen';
import type { LandingMessages } from './landing-messages';

export const zhHant: LandingMessages = {
  meta: {
    title: 'VoCat - 我的單字本',
    description:
      '把不會的單字記下來，VoCat 會用小工具和通知一再讓你看到，並用 FSRS 在你快忘記前再考你一次。四種測驗、單字數量無上限、可離線使用，還能備份到 Google 雲端硬碟。',
  },
  header: {
    themeToggle: '切換淺色與深色模式',
    languageMenu: '語言',
    download: '下載 App',
  },
  backToTop: '回到頂端',
  stores: {
    [Store.AppStore]: { action: '下載', name: 'App Store' },
    [Store.GooglePlay]: { action: '下載', name: 'Google Play' },
  },
  hero: {
    titleLines: ['看著看著就記住了，', '專屬於你的單字本'],
    lead: '單字數量無上限，有效率地學習。',
    screenAlt: 'VoCat 介紹畫面：itinerary 逐漸變淡，再以螢光筆標示重新出現，下方寫著「快忘記的時候，再讓你看一次」',
    banner: {
      word: 'itinerary',
      meaning: '旅行行程表',
      taglineLines: ['快忘記的時候，', '再讓你看一次'],
    },
  },
  forgetting: {
    title: '快忘記的時候，再問你一次。',
    body: 'VoCat 用間隔重複演算法 FSRS 計算每個單字你什麼時候會忘，並在那之前再考你一次。記得越牢，下次複習就越往後延。不用再把時間花在已經會的單字上。',
    learned: '學會',
    review: '第 {value} 次複習',
    interval: '{value} 天後',
  },
  wordReport: {
    title: '不必全部重來。',
    body: 'VoCat 會把單字、意思、詞性和例句分開記錄，只再考你不熟的部分。每一項都有自己的記憶率和下次複習時間，單字記熟了但意思還模糊的話，意思會更早回來複習。',
    screenAlt: 'allocate 的 FSRS 學習紀錄：單字、意思、詞性、例句各自有記憶率與下次複習日，展開的意思項目顯示遺忘曲線，下次複習在 12 月 21 日',
  },
  quiz: {
    title: '做各種測驗，單字自然就記住了。',
    body: '翻卡片、從選項中挑、自己拼出來，或者只用聽的都可以。之後還能只重做答錯的單字。',
    tryHint: '點擊親自試試看。',
    modes: {
      [QuizMode.Flashcard]: { name: '單字卡', description: '一張張翻卡，分出會的和不會的單字。' },
      [QuizMode.MultipleChoice]: { name: '選擇題', description: '從四個選項中選出正確的單字。' },
      [QuizMode.Dictation]: { name: '聽寫', description: '看著意思，自己拼出單字。' },
      [QuizMode.Blinker]: { name: '閃示', description: '單字和意思輪流出現並朗讀出來。搭公車、運動時都能聽。' },
    },
    app: {
      vocabulary: '必背英文單字',
      words: [
        { word: 'abundant', pos: '形容詞', meanings: ['豐富的', '大量的'] },
        { word: 'reluctant', pos: '形容詞', meanings: ['不情願的', '勉強的'] },
        { word: 'vivid', pos: '形容詞', meanings: ['生動的', '鮮明的'] },
        { word: 'diligent', pos: '形容詞', meanings: ['勤奮的', '用功的'] },
      ],
      languages: { word: 'en-US', meaning: 'zh-TW' },
      nero: '尼祿',
      guides: {
        [QuizMode.Flashcard]: '認識的單字請向右滑(🙆‍♂️)，不認識的請向左滑(🙅‍♀️)！',
        [QuizMode.MultipleChoice]: '請選擇與意思對應的單字！',
        [QuizMode.Dictation]: '評分時會忽略大小寫、特殊字元和括號內的文字。',
        [QuizMode.Blinker]: '按下下方的播放按鈕，就會朗讀所有單字。想編輯單字的話，請長按該單字。',
      },
      familiar: {
        [Familiar.Unmarked]: { label: '未標記的單字', toast: '取消標記' },
        [Familiar.Familiar]: { label: '已記住的單字', toast: '標記為已記住' },
        [Familiar.Unfamiliar]: { label: '易混淆的單字', toast: '標記為易混淆' },
      },
      dictationHint: '請輸入單字。',
      right: '答對',
      wrong: '答錯',
      buttons: {
        dontKnow: '不認識的單字',
        know: '認識的單字',
        rewind: '回到上一張卡片',
        previous: '回到上一個',
        next: '前往下一個',
        submit: '送出',
        retry: '再做一次',
        speak: '朗讀單字',
        showAnswer: '看答案',
        play: '播放',
        pause: '暫停',
      },
    },
  },
  glance: {
    title: '不用打開 App 也看得到單字。',
    body: '每次拿起手機，記下的單字就在眼前。不用另外挪出時間，也會一直看到。',
    items: {
      [AppScreen.HomeWidget]: {
        title: '主畫面小工具',
        body: '顯示你選的單字本裡的單字，連同意思、詞性和例句。更換頻率也由你決定。',
        screenAlt: '主畫面小工具顯示 voucher 的詞性、意思和例句',
      },
      [AppScreen.LockScreen]: {
        title: '鎖定畫面與單字通知',
        body: '把單字放在鎖定畫面上，單字通知最快每 15 分鐘一次。',
        screenAlt: '鎖定畫面上有 reimburse 的單字通知，以及顯示 voucher 的鎖定畫面小工具',
      },
    },
  },
  ownership: {
    title: '沒有限制，不需網路，任何語言都行。',
    points: {
      [OwnershipPoint.Unlimited]: { title: '單字數量無上限', body: '單字本和單字想建多少就建多少。' },
      [OwnershipPoint.Import]: { title: '從 Excel、Google 試算表、CSV 匯入', body: '整理在 Excel、Google 試算表或 CSV 檔案裡的單字，可以一次加進來。' },
      [OwnershipPoint.Offline]: { title: '支援離線使用', body: '沒有網路也能照常使用。' },
      [OwnershipPoint.Languages]: { title: '支援 {count} 種語言', body: '英文、日文、中文等等都支援。不管在哪種語言裡看到的單字，都能記下來。' },
      [OwnershipPoint.Backup]: {
        title: 'Google 雲端硬碟備份與同步',
        body: '按一下就能備份，手機和平板的單字本保持一致。',
      },
      [OwnershipPoint.Share]: { title: '分享單字本', body: '把單字本傳給朋友，一起學習。' },
    },
  },
  features: {
    title: '每天一點點，不中斷。',
    items: {
      [AppScreen.Calendar]: {
        title: '學過的日子都留在月曆上。',
        body: '點一下日期就能看到當天加入的單字，也能只用那天的單字做測驗。',
        screenAlt: '12 月的月曆上標示每天加入的單字數，並列出 13 日加入的單字',
      },
      [AppScreen.QuizPraise]: {
        title: '考 100 分，尼祿會誇你。',
        body: '分數不同，尼祿說的話也不一樣。全部答對時聽到的那句話，會讓人偷偷期待。',
        screenAlt: '單字卡測驗 10 題全對拿到 100 分，尼祿正在稱讚的畫面',
      },
      [AppScreen.Statistics]: {
        title: '告訴你今天該複習哪些單字。',
        body: '平均記憶率和接下來的複習排程一目了然。只要完成今天的份量就好。',
        screenAlt: '學習統計畫面，有平均記憶率、今天要複習的單字數，以及學習量和複習排程圖表',
      },
      [AppScreen.DarkMode]: {
        title: '晚上也不刺眼。',
        body: '不是貓派？還有狗狗 Nell 主題。每個主題都有深色版本，關燈躺在床上背也沒問題。',
        screenAlt: '狗狗 Nell 主題黑色版的單字本列表，每個單字本上都有狗狗探出頭',
      },
    },
  },
  reviews: {
    title: '比起廣告，更該相信評論。',
  },
  closing: {
    title: '今天看到不會的單字？現在就記下來。',
    body: '免費開始。你只要記下來，再拿給你看的事就交給 VoCat。',
  },
  footer: {
    contact: '聯絡我們',
  },
};
