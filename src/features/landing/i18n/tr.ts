import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { Familiar, QuizMode } from '../domain/quiz-mode';
import { AppScreen } from '../domain/app-screen';
import type { LandingMessages } from './landing-messages';

export const tr: LandingMessages = {
  meta: {
    title: 'VoCat - Kendi kelime defterin',
    description:
      'Bilmediğin kelimeleri yaz, VoCat onları widget’larda ve bildirimlerde sürekli göstersin ve FSRS ile tam unutmadan önce sana yeniden sorsun. Dört test türü, sınırsız kelime, çevrimdışı kullanım ve Google Drive yedekleme.',
  },
  header: {
    themeToggle: 'Açık ve koyu mod arasında geçiş yap',
    languageMenu: 'Dil',
    download: 'Uygulamayı indir',
  },
  backToTop: 'Başa dön',
  stores: {
    [Store.AppStore]: { action: 'İndirin', name: 'App Store' },
    [Store.GooglePlay]: { action: 'Alın', name: 'Google Play' },
  },
  hero: {
    titleLines: ['Gördükçe akılda kalan,', 'kendi kelime defterin'],
    lead: 'Kelime sınırı olmadan, verimli çalış.',
    screenAlt: 'VoCat tanıtım ekranı: itinerary yavaş yavaş soluyor, sonra fosforlu kalemle yeniden beliriyor; altında “Unutmak üzereyken yeniden gösteririz” yazıyor',
    banner: {
      word: 'itinerary',
      meaning: 'seyahat planı',
      taglineLines: ['Unutmak üzereyken', 'yeniden gösteririz'],
    },
  },
  forgetting: {
    title: 'Unutmak üzereyken yeniden sorar.',
    body: 'VoCat, aralıklı tekrar algoritması FSRS ile her kelimeyi ne zaman unutacağını hesaplar ve tam öncesinde sana yeniden sorar. Bir kelimeyi ne kadar iyi hatırlarsan bir sonraki tekrar o kadar ileri kayar. Zaten bildiğin kelimelere vakit harcamazsın.',
    learned: 'Öğrenildi',
    review: '{value}. tekrar',
    interval: '{value} gün sonra',
  },
  wordReport: {
    title: 'Her şeyi baştan tekrar etmene gerek yok.',
    body: 'VoCat kelimeyi, anlamını, kelime türünü ve örneği ayrı ayrı hatırlar ve yalnızca emin olmadığın kısmı sorar. Her birinin kendi hatırlama oranı ve sonraki tekrar tarihi var; kelimeyi iyi biliyor ama anlamı bulanıksa, anlamın tekrarı daha erken gelir.',
    screenAlt: 'allocate kelimesinin FSRS çalışma geçmişi: kelime, anlam, kelime türü ve örneğin her birinin kendi hatırlama oranı ve sonraki tekrar tarihi var; açık olan anlam satırında unutma eğrisi ve 21 Aralık’taki sonraki tekrar görünüyor',
  },
  quiz: {
    title: 'Farklı testler çözdükçe kelimeler akılda kalır.',
    body: 'Kart çevir, şıklardan seç, kendin yaz ya da sadece dinle. Sonra yalnızca yanlış yaptığın kelimeleri tekrar çöz.',
    tryHint: 'Tıklayıp kendin dene.',
    modes: {
      [QuizMode.Flashcard]: { name: 'Hafıza kartları', description: 'Kartları çevir, bildiğin ve bilmediğin kelimeleri ayır.' },
      [QuizMode.MultipleChoice]: { name: 'Çoktan seçmeli', description: 'Dört şık arasından doğru kelimeyi seç.' },
      [QuizMode.Dictation]: { name: 'Dikte', description: 'Anlamına bak, yazılışını kendin yaz.' },
      [QuizMode.Blinker]: { name: 'Flaş', description: 'Kelimeler ve anlamları art arda gösterilip sesli okunur. Otobüste de, sporda da.' },
    },
    app: {
      vocabulary: 'Temel İngilizce Kelimeler',
      words: [
        { word: 'abundant', pos: 'sıfat', meanings: ['bol', 'zengin'] },
        { word: 'reluctant', pos: 'sıfat', meanings: ['isteksiz', 'gönülsüz'] },
        { word: 'vivid', pos: 'sıfat', meanings: ['canlı', 'parlak'] },
        { word: 'diligent', pos: 'sıfat', meanings: ['çalışkan', 'gayretli'] },
      ],
      languages: { word: 'en-US', meaning: 'tr-TR' },
      nero: 'Nero',
      guides: {
        [QuizMode.Flashcard]: 'Bu kelimeyi biliyorsanız, sağa kaydırın(🙆‍♂️️) aksi takdirde sola kaydırın(🙅‍♀️)!',
        [QuizMode.MultipleChoice]: 'Anlamı için Kelime seçin!',
        [QuizMode.Dictation]: 'Büyük/küçük harf, özel karakterler ve parantez içindeki dizeler dikkate alınmaz ve not verilir.',
        [QuizMode.Blinker]:
          'Alttaki oynat düğmesine basarsanız, kelimenin tamamı size okunacaktır. Eğer bir kelimeyi düzenlemek istiyorsanız, sadece basılı tutun.',
      },
      familiar: {
        [Familiar.Unmarked]: { label: 'İşaretlenmemiş kelimeler', toast: 'İşareti Kaldır' },
        [Familiar.Familiar]: { label: 'Bilinen kelimeler', toast: 'Bilinen kelimeleri işaretleyin' },
        [Familiar.Unfamiliar]: { label: 'Bilinmeyen kelimeler', toast: 'Bilinmeyen kelimeleri işaretleyin' },
      },
      dictationHint: 'Lütfen Kelime girin.',
      right: 'Doğru',
      wrong: 'Yanlış',
      buttons: {
        dontKnow: 'Bilinmeyen kelime',
        know: 'Bildiğiniz kelime',
        rewind: 'Önceki karta geri dön',
        previous: 'Geri git',
        next: 'Sıradakine geç',
        submit: 'Gönder',
        retry: 'Tekrar Dene',
        speak: 'Kelimeyi oku',
        showAnswer: 'Cevabı göster',
        play: 'Oynat',
        pause: 'Duraklat',
      },
    },
  },
  glance: {
    title: 'Uygulamayı açmadan da kelimeleri görürsün.',
    body: 'Telefonuna her baktığında yazdığın bir kelime gözüne çarpar. Ayrıca vakit ayırmadan onları tekrar tekrar görürsün.',
    items: {
      [AppScreen.HomeWidget]: {
        title: 'Ana ekran widget’ı',
        body: 'Seçtiğin defterlerden kelimeleri anlamı, kelime türü ve örneğiyle gösterir. Ne sıklıkla değişeceğini sen seçersin.',
        screenAlt: 'comply kelimesini kelime türü, anlamı ve örnek cümlesiyle gösteren bir ana ekran widget’ı',
      },
      [AppScreen.LockScreen]: {
        title: 'Kilit ekranı ve kelime bildirimleri',
        body: 'Kilit ekranına bir kelime koy ve 15 dakikada bire kadar sık kelime bildirimleri al.',
        screenAlt: 'reimburse kelime bildirimi ve comply gösteren kilit ekranı widget’ı bulunan bir kilit ekranı',
      },
    },
  },
  ownership: {
    title: 'Sınır yok. İnternet gerekmez. Her dilde.',
    points: {
      [OwnershipPoint.Unlimited]: { title: 'Sınırsız kelime', body: 'İstediğin kadar defter ve kelime oluştur.' },
      [OwnershipPoint.Import]: { title: 'Excel, Google E-Tablolar ve CSV’den aktar', body: 'Excel’de, Google E-Tablolar’da ya da CSV dosyasında topladığın kelimeleri tek seferde ekle.' },
      [OwnershipPoint.Offline]: { title: 'Çevrimdışı çalışır', body: 'İnternet olmadan da uygulamayı kullan.' },
      [OwnershipPoint.Languages]: { title: '{count} dil desteği', body: 'İngilizce, Japonca, Çince ve daha fazlası. Hangi dilde gördüğün kelime olursa olsun kaydedebilirsin.' },
      [OwnershipPoint.Backup]: {
        title: 'Google Drive yedekleme ve eşitleme',
        body: 'Tek dokunuşla yedekle, telefonundaki ve tabletindeki defterler hep aynı kalsın.',
      },
      [OwnershipPoint.Share]: { title: 'Defter paylaşımı', body: 'Bir defteri arkadaşına gönder, birlikte çalışın.' },
    },
  },
  features: {
    title: 'Her gün biraz, ara vermeden.',
    items: {
      [AppScreen.Calendar]: {
        title: 'Her kelime takvime işlenir.',
        body: 'Bir güne dokun, o gün eklediğin kelimeleri gör ya da sadece onlarla test çöz.',
        screenAlt: 'Her günde eklenen kelime sayısını ve 13’ünde eklenen kelimeleri gösteren bir aralık takvimi',
      },
      [AppScreen.QuizPraise]: {
        title: '100 alırsan Nero seni över.',
        body: 'Nero’nun her puana söyleyecek başka bir sözü var. Hepsini doğru yapınca gelen o küçük övgüyü bekler olursun.',
        screenAlt: '10 sorunun hepsi doğru, 100 puanlık bir hafıza kartı testi ve öven Nero',
      },
      [AppScreen.Statistics]: {
        title: 'Bugün neyi tekrar edeceğini söyler.',
        body: 'Ortalama hatırlama oranını ve yaklaşan tekrarları bir bakışta gör. Sadece bugünkü payını yap.',
        screenAlt: 'Ortalama hatırlama oranı, bugünkü tekrarlar ve çalışma ile tekrar grafikleri bulunan çalışma istatistikleri',
      },
      [AppScreen.DarkMode]: {
        title: 'Gece de göz almaz.',
        body: 'Kedi sever değil misin? Köpek Nell temasına geç. Her temanın koyu sürümü var; ışıklar kapalı, yatakta çalışabilirsin.',
        screenAlt: 'Köpek Nell temasının siyah sürümünde, her defterin üstünden köpeğin baktığı defter listesi',
      },
    },
  },
  reviews: {
    title: 'Reklama değil, yorumlara güven.',
  },
  closing: {
    title: 'Bugün yeni bir kelime mi gördün? Hemen yaz.',
    body: 'Ücretsiz. Sen sadece yaz, yeniden göstermek VoCat’in işi.',
  },
  footer: {
    contact: 'İletişim',
  },
};
