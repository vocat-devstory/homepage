import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { Familiar, QuizMode } from '../domain/quiz-mode';
import { AppScreen } from '../domain/app-screen';
import type { LandingMessages } from './landing-messages';

export const zhHans: LandingMessages = {
  meta: {
    title: 'VoCat - 我的单词本',
    description:
      '把不认识的单词记下来，VoCat 会用小组件和通知反复给你看，并用 FSRS 在你快忘记之前再考你一次。四种测验、单词数量不限、可离线使用，还能备份到 Google 云端硬盘。',
  },
  header: {
    themeToggle: '切换浅色和深色模式',
    languageMenu: '语言',
    download: '下载 App',
  },
  backToTop: '回到顶部',
  stores: {
    [Store.AppStore]: { action: '下载', name: 'App Store' },
    [Store.GooglePlay]: { action: '下载', name: 'Google Play' },
  },
  hero: {
    titleLines: ['看着看着就记住了，', '属于你自己的单词本'],
    lead: '单词数量不限，高效学习。',
    screenAlt: 'VoCat 介绍画面：itinerary 渐渐变淡，又带着荧光笔标记重新出现，下方写着“快忘的时候，再给你看一次”',
    banner: {
      word: 'itinerary',
      meaning: '旅行行程表',
      taglineLines: ['快忘的时候，', '再给你看一次'],
    },
  },
  forgetting: {
    title: '快忘的时候，再问你一次。',
    body: 'VoCat 用间隔重复算法 FSRS 计算你什么时候会忘记每个单词，并在那之前再考你一次。记得越牢，下次复习就越往后推。不用再把时间花在已经会的单词上。',
    learned: '学会',
    review: '第 {value} 次复习',
    interval: '{value} 天后',
  },
  wordReport: {
    title: '不用全部重来。',
    body: 'VoCat 会把单词、词义、词性和例句分开记录，只再考你没把握的部分。每一项都有自己的记忆率和下次复习时间，单词记牢了但意思还模糊的话，意思会更早回来复习。',
    screenAlt: 'allocate 的 FSRS 学习记录：单词、词义、词性、例句各有自己的记忆率和下次复习日期，展开的词义一栏显示遗忘曲线，下次复习在 12 月 21 日',
  },
  quiz: {
    title: '做各种测验，单词自然就记住了。',
    body: '翻卡片、从选项里挑、自己拼写，或者只是听都行。之后还能只重做答错的单词。',
    tryHint: '点击亲自试一试。',
    modes: {
      [QuizMode.Flashcard]: { name: '闪卡', description: '一张张翻卡，把认识和不认识的单词分开。' },
      [QuizMode.MultipleChoice]: { name: '选择题', description: '从四个选项中选出正确的单词。' },
      [QuizMode.Dictation]: { name: '听写', description: '看着词义，自己拼出单词。' },
      [QuizMode.Blinker]: { name: '闪现', description: '单词和词义轮流出现并朗读出来。坐公交、健身时都能听。' },
    },
    app: {
      vocabulary: '必背英语单词',
      words: [
        { word: 'abundant', pos: '形容词', meanings: ['丰富的', '大量的'] },
        { word: 'reluctant', pos: '形容词', meanings: ['不情愿的', '勉强的'] },
        { word: 'vivid', pos: '形容词', meanings: ['生动的', '鲜明的'] },
        { word: 'diligent', pos: '形容词', meanings: ['勤奋的', '用功的'] },
      ],
      languages: { word: 'en-US', meaning: 'zh-CN' },
      nero: 'Nero',
      guides: {
        [QuizMode.Flashcard]: '如果你认识这个词，请向右滑动 (🙆‍♂️️)，否则请向左滑动 (🙅‍♀️)',
        [QuizMode.MultipleChoice]: '请选择 词义 的 单词',
        [QuizMode.Dictation]: '评分时忽略大小写、特殊字符和括号内的字符串。',
        [QuizMode.Blinker]: '点击下方播放按钮即可收听单词完整朗读。要编辑单词，只需长按即可。',
      },
      familiar: {
        [Familiar.Unmarked]: { label: '未标记的词', toast: '取消标记' },
        [Familiar.Familiar]: { label: '熟词', toast: '标记为熟词' },
        [Familiar.Unfamiliar]: { label: '生词', toast: '标记为生词' },
      },
      dictationHint: '请输入 单词。',
      right: '正确',
      wrong: '错误',
      buttons: {
        dontKnow: '未知单词',
        know: '认识的单词',
        rewind: '恢复上一张卡',
        previous: '回到上一题',
        next: '进入下一题',
        submit: '提交',
        retry: '再来一次',
        speak: '阅读单词',
        showAnswer: '显示答案',
        play: '播放',
        pause: '暂停',
      },
    },
  },
  glance: {
    title: '不打开 App 也能看到单词。',
    body: '每次看手机，记下的单词就在眼前。不用专门抽时间，也会一直看到。',
    items: {
      [AppScreen.HomeWidget]: {
        title: '主屏幕小组件',
        body: '显示你所选单词本里的单词，附带词义、词性和例句。多久换一个也由你决定。',
        screenAlt: '主屏幕小组件显示 touch base 的词性、词义和例句',
      },
      [AppScreen.LockScreen]: {
        title: '锁屏与单词通知',
        body: '把单词放到锁屏上，单词通知最快每 15 分钟一次。',
        screenAlt: '锁屏上有 reimburse 的单词通知，以及显示 touch base 的锁屏小组件',
      },
    },
  },
  ownership: {
    title: '没有限制，无需网络，任何语言都行。',
    points: {
      [OwnershipPoint.Unlimited]: { title: '单词数量不限', body: '单词本和单词想建多少就建多少。' },
      [OwnershipPoint.Import]: { title: '从 Excel、Google 表格、CSV 导入', body: '整理在 Excel、Google 表格或 CSV 文件里的单词，可以一次添加进来。' },
      [OwnershipPoint.Offline]: { title: '支持离线使用', body: '没有网络也能照常使用。' },
      [OwnershipPoint.Languages]: { title: '支持 {count} 种语言', body: '英语、日语、中文等等都支持。不管在哪种语言里遇到的单词，都能记下来。' },
      [OwnershipPoint.Backup]: {
        title: 'Google 云端硬盘备份与同步',
        body: '一键备份，手机和平板上的单词本保持一致。',
      },
      [OwnershipPoint.Share]: { title: '分享单词本', body: '把单词本发给朋友，一起学习。' },
    },
  },
  features: {
    title: '每天一点点，不间断。',
    items: {
      [AppScreen.Calendar]: {
        title: '学过的日子都记在日历上。',
        body: '点一下日期就能看到当天添加的单词，也能只用那天的单词做测验。',
        screenAlt: '12 月的日历上标着每天添加的单词数，并列出 13 日添加的单词',
      },
      [AppScreen.QuizPraise]: {
        title: '考满分，Nero 会夸你。',
        body: '分数不同，Nero 说的话也不一样。全部答对时听到的那句话，会让人暗暗期待。',
        screenAlt: '闪卡测验 10 题全对得到 100 分，Nero 正在夸奖的画面',
      },
      [AppScreen.Statistics]: {
        title: '告诉你今天该复习哪些单词。',
        body: '平均记忆率和之后的复习安排一目了然。只要完成今天的量就好。',
        screenAlt: '学习统计画面，有平均记忆率、今天要复习的单词数，以及学习量和复习安排图表',
      },
      [AppScreen.DarkMode]: {
        title: '晚上也不刺眼。',
        body: '不是猫派？还有狗狗 Nell 主题。每个主题都有深色版本，关灯躺在床上背也没问题。',
        screenAlt: '狗狗 Nell 主题黑色版的单词本列表，每个单词本上都有狗狗探出头',
      },
    },
  },
  reviews: {
    title: '比起广告，更该相信评价。',
  },
  closing: {
    title: '今天遇到不认识的单词？现在就记下来。',
    body: '免费开始。你只管记下来，再拿给你看的事交给 VoCat。',
  },
  footer: {
    contact: '联系我们',
  },
};
