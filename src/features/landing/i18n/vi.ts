import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { Familiar, QuizMode } from '../domain/quiz-mode';
import { AppScreen } from '../domain/app-screen';
import type { LandingMessages } from './landing-messages';

export const vi: LandingMessages = {
  meta: {
    title: 'VoCat - Sổ từ vựng của riêng bạn',
    description:
      'Ghi lại từ chưa biết, VoCat sẽ cho bạn thấy lại qua widget và thông báo, rồi dùng FSRS hỏi lại ngay trước khi bạn quên. Bốn kiểu ôn tập, không giới hạn số từ, dùng được khi không có mạng và sao lưu lên Google Drive.',
  },
  header: {
    themeToggle: 'Chuyển chế độ sáng/tối',
    languageMenu: 'Ngôn ngữ',
    download: 'Tải ứng dụng',
  },
  backToTop: 'Lên đầu trang',
  stores: {
    [Store.AppStore]: { action: 'Tải về trên', name: 'App Store' },
    [Store.GooglePlay]: { action: 'Tải nội dung trên', name: 'Google Play' },
  },
  hero: {
    titleLines: ['Nhìn mãi rồi sẽ nhớ,', 'sổ từ vựng của riêng bạn'],
    lead: 'Học hiệu quả, không giới hạn số từ.',
    screenAlt: 'Màn hình giới thiệu VoCat: từ itinerary mờ dần rồi hiện lại cùng vệt bút dạ quang, phía dưới là dòng chữ “Sắp quên thì mình cho xem lại”',
    banner: {
      word: 'itinerary',
      meaning: 'lịch trình chuyến đi',
      taglineLines: ['Sắp quên thì', 'mình cho xem lại'],
    },
  },
  forgetting: {
    title: 'Sắp quên là được hỏi lại.',
    body: 'VoCat dùng thuật toán lặp lại ngắt quãng FSRS để tính khi nào bạn sẽ quên từng từ, và hỏi lại ngay trước lúc đó. Từ nào bạn càng nhớ chắc, lần ôn sau càng lùi xa. Không phải tốn thời gian cho từ đã thuộc.',
    learned: 'Ngày học',
    review: 'Ôn lần {value}',
    interval: '{value} ngày sau',
  },
  wordReport: {
    title: 'Không cần ôn lại tất cả.',
    body: 'VoCat ghi nhớ riêng từ vựng, nghĩa, loại từ và ví dụ, rồi chỉ hỏi lại phần bạn còn lơ mơ. Mỗi phần có tỉ lệ ghi nhớ và lịch ôn riêng, nên nếu bạn đã thuộc từ mà nghĩa còn mơ hồ, phần nghĩa sẽ được ôn lại sớm hơn.',
    screenAlt: 'Lịch sử học FSRS của từ allocate: từ vựng, nghĩa, loại từ và ví dụ đều có tỉ lệ ghi nhớ và ngày ôn tiếp theo riêng, mục nghĩa đang mở hiện đường cong quên và lần ôn tiếp theo vào ngày 21 tháng 12',
  },
  quiz: {
    title: 'Làm đủ kiểu bài ôn, từ sẽ tự vào đầu.',
    body: 'Lật thẻ, chọn đáp án, tự viết ra hay chỉ cần nghe. Sau đó làm lại riêng những từ bị sai.',
    tryHint: 'Nhấn để tự dùng thử.',
    modes: {
      [QuizMode.Flashcard]: { name: 'Thẻ ghi nhớ', description: 'Lật từng thẻ và tách từ đã biết khỏi từ chưa biết.' },
      [QuizMode.MultipleChoice]: { name: 'Trắc nghiệm', description: 'Chọn từ đúng trong bốn đáp án.' },
      [QuizMode.Dictation]: { name: 'Chính tả', description: 'Nhìn nghĩa và tự gõ cách viết.' },
      [QuizMode.Blinker]: { name: 'Nhấp nháy', description: 'Từ và nghĩa cứ thế hiện lên và được đọc to. Trên xe buýt hay lúc tập thể dục đều được.' },
    },
    app: {
      vocabulary: 'Từ vựng tiếng Anh thiết yếu',
      words: [
        { word: 'abundant', pos: 'tính từ', meanings: ['dồi dào', 'phong phú'] },
        { word: 'reluctant', pos: 'tính từ', meanings: ['miễn cưỡng', 'không muốn'] },
        { word: 'vivid', pos: 'tính từ', meanings: ['sống động', 'rực rỡ'] },
        { word: 'diligent', pos: 'tính từ', meanings: ['siêng năng', 'chăm chỉ'] },
      ],
      languages: { word: 'en-US', meaning: 'vi-VN' },
      nero: 'Nero',
      guides: {
        [QuizMode.Flashcard]: 'Nếu bạn biết từ vựng này, hãy quẹt phải (🙆‍♂️️) và ngược lại thì quẹt trái (🙅‍♀️)!',
        [QuizMode.MultipleChoice]: 'Vui lòng chọn Từ vựng tương ứng với Nghĩa',
        [QuizMode.Dictation]: 'Chữ hoa/thường, ký tự đặc biệt và chuỗi trong ngoặc đơn sẽ được bỏ qua khi chấm điểm.',
        [QuizMode.Blinker]: 'Nếu bạn nhấn nút phát ở dưới, toàn bộ từ sẽ được đọc cho bạn nghe. Nếu bạn muốn chỉnh sửa một từ, chỉ cần nhấn và giữ nó.',
      },
      familiar: {
        [Familiar.Unmarked]: { label: 'Hủy đánh dấu từ', toast: 'Hủy đánh dấu' },
        [Familiar.Familiar]: { label: 'Từ đã biết', toast: 'Đánh dấu từ đã biết' },
        [Familiar.Unfamiliar]: { label: 'Từ chưa biết', toast: 'Đánh dấu từ chưa biết' },
      },
      dictationHint: 'Vui lòng nhập Từ vựng.',
      right: 'Đúng',
      wrong: 'Sai',
      buttons: {
        dontKnow: 'Từ chưa biết',
        know: 'Từ đã biết',
        rewind: 'Tải các thẻ trước đó',
        previous: 'Quay về câu trước',
        next: 'Tới câu tiếp theo',
        submit: 'Nộp bài',
        retry: 'Thử lại!',
        speak: 'Đọc từ',
        showAnswer: 'Hiển thị đáp án',
        play: 'Phát',
        pause: 'Tạm dừng',
      },
    },
  },
  glance: {
    title: 'Không mở ứng dụng vẫn thấy từ vựng.',
    body: 'Mỗi lần nhìn điện thoại, từ bạn đã ghi lại hiện ra trước mắt. Không cần dành thời gian riêng mà vẫn gặp lại từ hoài.',
    items: {
      [AppScreen.HomeWidget]: {
        title: 'Widget màn hình chính',
        body: 'Hiện từ trong những sổ bạn chọn, kèm nghĩa, loại từ và ví dụ. Bạn tự chọn bao lâu thì đổi từ.',
        screenAlt: 'Widget màn hình chính hiện từ comply cùng loại từ, nghĩa và câu ví dụ',
      },
      [AppScreen.LockScreen]: {
        title: 'Màn hình khóa và thông báo từ vựng',
        body: 'Đặt từ lên màn hình khóa và nhận thông báo từ vựng, dày nhất là 15 phút một lần.',
        screenAlt: 'Màn hình khóa có thông báo từ reimburse và widget màn hình khóa hiện từ comply',
      },
    },
  },
  ownership: {
    title: 'Không giới hạn. Không cần mạng. Ngôn ngữ nào cũng được.',
    points: {
      [OwnershipPoint.Unlimited]: { title: 'Không giới hạn số từ', body: 'Tạo bao nhiêu sổ và từ tùy thích.' },
      [OwnershipPoint.Import]: { title: 'Nhập từ Excel, Google Sheets, CSV', body: 'Từ đã gom sẵn trong Excel, Google Sheets hay tệp CSV cũng thêm được một lần là xong.' },
      [OwnershipPoint.Offline]: { title: 'Hỗ trợ ngoại tuyến', body: 'Dùng ứng dụng bình thường khi không có mạng.' },
      [OwnershipPoint.Languages]: { title: 'Hỗ trợ {count} ngôn ngữ', body: 'Tiếng Anh, tiếng Nhật, tiếng Trung và nhiều thứ tiếng khác. Gặp từ bằng ngôn ngữ nào cũng ghi lại được.' },
      [OwnershipPoint.Backup]: {
        title: 'Sao lưu và đồng bộ Google Drive',
        body: 'Sao lưu chỉ với một chạm, sổ từ trên điện thoại và máy tính bảng luôn khớp nhau.',
      },
      [OwnershipPoint.Share]: { title: 'Chia sẻ sổ từ', body: 'Gửi sổ từ cho bạn bè và cùng nhau học.' },
    },
  },
  features: {
    title: 'Mỗi ngày một chút, không đứt quãng.',
    items: {
      [AppScreen.Calendar]: {
        title: 'Ngày học được ghi lên lịch.',
        body: 'Chạm vào một ngày để xem từ đã thêm hôm đó, hoặc làm bài ôn chỉ với những từ ấy.',
        screenAlt: 'Lịch tháng 12 hiện số từ đã thêm mỗi ngày và danh sách từ thêm vào ngày 13',
      },
      [AppScreen.QuizPraise]: {
        title: 'Được 100 điểm là Nero khen ngay.',
        body: 'Mỗi mức điểm, Nero lại nói một câu khác. Đúng hết thì có lời khen nho nhỏ đang chờ.',
        screenAlt: 'Bài ôn thẻ ghi nhớ đúng cả 10 câu, được 100 điểm và Nero đang khen',
      },
      [AppScreen.Statistics]: {
        title: 'Cho bạn biết hôm nay cần ôn gì.',
        body: 'Xem nhanh tỉ lệ ghi nhớ trung bình và lịch ôn sắp tới. Chỉ cần làm phần của hôm nay.',
        screenAlt: 'Màn hình thống kê học tập với tỉ lệ ghi nhớ trung bình, số từ cần ôn hôm nay và các biểu đồ',
      },
      [AppScreen.DarkMode]: {
        title: 'Ban đêm cũng không chói mắt.',
        body: 'Không mê mèo? Có chủ đề chú chó Nell. Chủ đề nào cũng có bản tối, tắt đèn nằm trên giường học vẫn ổn.',
        screenAlt: 'Danh sách sổ từ ở bản đen của chủ đề chó Nell, mỗi sổ có chú chó ló đầu ra',
      },
    },
  },
  reviews: {
    title: 'Đừng tin quảng cáo, hãy tin đánh giá.',
  },
  closing: {
    title: 'Hôm nay gặp từ mới? Ghi lại ngay đi.',
    body: 'Miễn phí. Bạn chỉ cần ghi lại, việc cho bạn thấy lại cứ để VoCat lo.',
  },
  footer: {
    contact: 'Liên hệ',
  },
};
