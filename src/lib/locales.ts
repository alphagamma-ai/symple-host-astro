export const LOCALES = ['en', 'jp', 'id'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_PREFIXES: Record<Locale, string> = {
  en: '',
  jp: '/jp',
  id: '/id',
};

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  jp: '日本語',
  id: 'ID',
};

export const LOCALE_LANG: Record<Locale, string> = {
  en: 'en',
  jp: 'ja',
  id: 'id',
};

export function getLocalePrefix(locale: Locale): string {
  return LOCALE_PREFIXES[locale];
}

export function localizePath(path: string, locale: Locale): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const withoutLocale = cleanPath.replace(/^\/(jp|id)(?=\/|$)/, '') || '/';
  const prefix = getLocalePrefix(locale);
  if (withoutLocale === '/') return prefix || '/';
  return `${prefix}${withoutLocale}`;
}

/**
 * Top-level sections that exist only in English: there is no /id or /jp
 * route behind them. Linking the language switcher to `/jp/about/` etc. sent
 * Google to ~40 404s (ALP-6149). The server 301s any such URL back to English.
 */
export const ENGLISH_ONLY_SECTIONS = [
  'videos',
  'webinars',
  'webinars-and-videos',
  'about',
  'contact',
  'privacy',
  'developers',
] as const;

const ENGLISH_ONLY_PATTERN = new RegExp(
  `^/(?:(?:jp|id)/)?(?:${ENGLISH_ONLY_SECTIONS.join('|')})(?:/|$)`,
);

export function isEnglishOnlyPath(path: string): boolean {
  return ENGLISH_ONLY_PATTERN.test(path);
}

/** Language-switcher target: the localized page, or the locale home when the page is English-only. */
export function localeSwitchHref(path: string, locale: Locale): string {
  if (locale !== DEFAULT_LOCALE && isEnglishOnlyPath(path)) return localizePath('/', locale);
  return localizePath(path, locale);
}

export const uiCopy = {
  en: {
    siteTitle: 'SympleHost Knowledge Base',
    titleSuffix: 'SympleHost Knowledge Base',
    defaultDescription: 'Browse our guides and tutorials to get the most out of SympleHost.',
    homeTitle: 'How can we help?',
    homeDescription: 'Browse our guides and tutorials to get the most out of SympleHost.',
    allTopics: 'All Topics',
    knowledgeBase: 'Knowledge Base',
    pricing: 'Pricing',
    blog: 'Blog',
    contact: 'Contact us',
    language: 'Language',
    articles: 'Articles',
    article: 'article',
    integrations: 'integrations',
    videos: 'Videos',
    videoDescription: 'Welcome videos, product tutorials, and focused walkthroughs.',
    webinars: 'Webinars',
    webinarDescription: 'Live sessions, customer success hours, and webinar recordings.',
    recordings: 'recordings',
    upcoming: 'upcoming',
    walkthroughs: 'walkthroughs',
    updated: 'Updated',
    noArticles: 'No articles in this category yet.',
    searchFaqs: 'Search frequently asked questions...',
    searchFaqsLabel: 'Search FAQs',
    search: 'Search',
    searchPlaceholder: 'Search the knowledge base...',
    searchHeroPlaceholder: 'Search guides, FAQs, and videos...',
    searchPrompt: 'Search articles, FAQs, videos, and webinars.',
    searchCategoryFilter: 'Category',
    questions: 'questions',
    noFaqMatches: 'No questions match your search.',
    browseByTopic: 'Browse by topic',
    localeNoticeTitle: '',
    localeNoticeBody: '',
    copyright: 'All rights reserved.',
  },
  jp: {
    siteTitle: 'SympleHost ナレッジベース',
    titleSuffix: 'SympleHost ナレッジベース',
    defaultDescription: 'SympleHostを最大限に活用するためのガイドとチュートリアルをご覧ください。',
    homeTitle: 'どのようなことでお困りですか？',
    homeDescription: '日本の宿泊運営チーム向けに、SympleHostの設定、予約管理、自動化、連携をわかりやすくまとめました。',
    allTopics: 'すべてのトピック',
    knowledgeBase: 'ナレッジベース',
    pricing: '料金',
    blog: 'ブログ',
    contact: 'お問い合わせ',
    language: '言語',
    articles: '記事',
    article: '記事',
    integrations: '連携',
    videos: '動画',
    videoDescription: '初期設定、製品チュートリアル、機能別のウォークスルーを確認できます。',
    webinars: 'ウェビナー',
    webinarDescription: 'ライブセッション、カスタマーサクセスアワー、録画済みウェビナーを確認できます。',
    recordings: '録画',
    upcoming: '開催予定',
    walkthroughs: 'ウォークスルー',
    updated: '更新日',
    noArticles: 'このカテゴリーの記事はまだありません。',
    searchFaqs: 'よくある質問を検索...',
    searchFaqsLabel: 'FAQを検索',
    search: '検索',
    searchPlaceholder: 'ナレッジベースを検索...',
    searchHeroPlaceholder: 'ガイド・FAQ・動画を検索...',
    searchPrompt: '記事、FAQ、動画、ウェビナーを検索できます。',
    searchCategoryFilter: 'カテゴリー',
    questions: '件の質問',
    noFaqMatches: '検索条件に一致する質問はありません。',
    browseByTopic: 'トピック別に見る',
    localeNoticeTitle: '日本語版を準備中です',
    localeNoticeBody: '画面表示とナビゲーションは日本語化済みです。記事本文は順次、日本市場向けの表現に更新していきます。',
    copyright: '無断転載を禁じます。',
  },
  id: {
    siteTitle: 'Basis Pengetahuan SympleHost',
    titleSuffix: 'Basis Pengetahuan SympleHost',
    defaultDescription: 'Jelajahi panduan dan tutorial untuk memaksimalkan penggunaan SympleHost.',
    homeTitle: 'Ada yang bisa kami bantu?',
    homeDescription: 'Panduan praktis untuk menyiapkan, mengelola, dan mengembangkan operasional properti dengan SympleHost.',
    allTopics: 'Semua Topik',
    knowledgeBase: 'Basis Pengetahuan',
    pricing: 'Harga',
    blog: 'Blog',
    contact: 'Hubungi kami',
    language: 'Bahasa',
    articles: 'Artikel',
    article: 'artikel',
    integrations: 'integrasi',
    videos: 'Video',
    videoDescription: 'Video sambutan, tutorial produk, dan walkthrough fitur.',
    webinars: 'Webinar',
    webinarDescription: 'Sesi live, customer success hour, dan rekaman webinar.',
    recordings: 'rekaman',
    upcoming: 'mendatang',
    walkthroughs: 'walkthrough',
    updated: 'Diperbarui',
    noArticles: 'Belum ada artikel di kategori ini.',
    searchFaqs: 'Cari pertanyaan umum...',
    searchFaqsLabel: 'Cari FAQ',
    search: 'Cari',
    searchPlaceholder: 'Cari di basis pengetahuan...',
    searchHeroPlaceholder: 'Cari panduan, FAQ, dan video...',
    searchPrompt: 'Cari artikel, FAQ, video, dan webinar.',
    searchCategoryFilter: 'Kategori',
    questions: 'pertanyaan',
    noFaqMatches: 'Tidak ada pertanyaan yang cocok dengan pencarian Anda.',
    browseByTopic: 'Jelajahi berdasarkan topik',
    localeNoticeTitle: 'Konten Indonesia sedang disiapkan',
    localeNoticeBody: 'Navigasi dan antarmuka sudah dilokalkan. Isi artikel akan diperbarui bertahap untuk pasar Indonesia.',
    copyright: 'Seluruh hak cipta dilindungi.',
  },
} satisfies Record<Locale, Record<string, string>>;

type CategoryText = {
  title: string;
  description?: string;
};

export const categoryCopy: Record<Locale, Record<string, CategoryText>> = {
  en: {},
  jp: {
    'getting-started': {
      title: 'SympleHostを始める',
      description: 'アカウント設定から物件管理の開始まで、最初に必要な手順をまとめました。',
    },
    'platform-guides': {
      title: 'SympleHostプラットフォームガイド',
      description: 'SympleHostの各機能を使いこなすためのステップ別ガイドです。',
    },
    'ai-and-api': {
      title: 'AI・API',
      description: 'AIアシスタントや開発者向け連携とSympleHostを接続します。',
    },
    faqs: {
      title: 'よくある質問',
      description: 'SympleHostについて宿泊運営者からよく寄せられる質問への回答です。',
    },
    integrations: {
      title: '連携',
      description: '外部のダイナミックプライシングツールなど、収益管理連携の設定ガイドです。',
    },
    'marketing-for-hosts': {
      title: '宿泊運営者向けマーケティング',
      description: '予約数を伸ばすための実践的なマーケティングプレイブックです。',
    },
    articles: {
      title: '記事',
      description: '民泊・短期賃貸運営者向けの市場トレンドとマーケティング実践ガイド。',
    },
    'str-market-trends': {
      title: '短期賃貸市場トレンド',
      description: 'アジア太平洋地域の民泊・短期賃貸市場データ、トレンド、見通しです。',
    },
  },
  id: {
    'getting-started': {
      title: 'Mulai dengan SympleHost',
      description: 'Semua yang Anda butuhkan untuk menyiapkan akun dan mulai mengelola properti.',
    },
    'platform-guides': {
      title: 'Panduan Platform SympleHost',
      description: 'Panduan langkah demi langkah untuk menguasai setiap fitur di SympleHost.',
    },
    'ai-and-api': {
      title: 'AI & API',
      description: 'Hubungkan SympleHost ke asisten AI dan integrasi developer.',
    },
    faqs: {
      title: 'FAQ',
      description: 'Jawaban cepat untuk pertanyaan paling umum dari host tentang SympleHost.',
    },
    integrations: {
      title: 'Integrasi',
      description: 'Integrasi revenue management untuk host yang memakai dynamic pricing eksternal.',
    },
    'marketing-for-hosts': {
      title: 'Pemasaran untuk Host',
      description: 'Playbook pemasaran praktis untuk membantu host mendapatkan lebih banyak booking.',
    },
    articles: {
      title: 'Artikel',
      description: 'Tren pasar STR dan playbook pemasaran untuk host sewa jangka pendek.',
    },
    'str-market-trends': {
      title: 'Tren Pasar STR',
      description: 'Data, tren, dan outlook pasar rental liburan untuk host di Asia-Pasifik.',
    },
  },
};

export const sectionCopy: Record<Locale, Record<string, string>> = {
  en: {},
  jp: {
    'Start here': 'まずはこちら',
    'Set up your account': 'アカウント設定',
    'Know your workspace': 'ワークスペースを理解する',
    'Connect your listings': 'リスティング接続',
    'Set up payments': '決済の設定',
    'Your first reservations': '最初の予約',
    'Messaging & guest communication': 'メッセージ・ゲスト対応',
    'Bookings & reservations': '予約管理',
    'Listings & pricing': 'リスティング・料金',
    Services: 'サービス',
    'Quotes & payments': '見積もり・決済',
    'Tasks & operations': 'タスク・運営',
    'AI assistants': 'AIアシスタント',
    'Developer API': '開発者API',
    'Marketing for hosts': '宿泊運営者向けマーケティング',
    'STR market trends': '短期賃貸市場トレンド',
    'Revenue management': '収益管理',
  },
  id: {
    'Start here': 'Mulai di sini',
    'Set up your account': 'Siapkan akun',
    'Know your workspace': 'Kenali workspace Anda',
    'Connect your listings': 'Hubungkan listing Anda',
    'Set up payments': 'Siapkan pembayaran',
    'Your first reservations': 'Reservasi pertama',
    'Messaging & guest communication': 'Pesan & komunikasi tamu',
    'Bookings & reservations': 'Booking & reservasi',
    'Listings & pricing': 'Listing & harga',
    Services: 'Layanan',
    'Quotes & payments': 'Penawaran & pembayaran',
    'Tasks & operations': 'Tugas & operasional',
    'AI assistants': 'Asisten AI',
    'Developer API': 'API Developer',
    'Marketing for hosts': 'Pemasaran untuk Host',
    'STR market trends': 'Tren Pasar STR',
    'Revenue management': 'Revenue management',
  },
};

type ArticleText = {
  title: string;
  description?: string;
};

export const articleCopy: Record<Locale, Record<string, ArticleText>> = {
  en: {},
  jp: {
    'get-ical-link-add-to-google-calendar': {
      title: 'リスティングのiCalリンクを取得してGoogleカレンダーに追加する',
      description: 'SympleHostのCalendar syncタブでリスティングのiCal exportリンクを生成・コピーし、Googleカレンダーに追加してブロック済みの日付を確認します。',
    },
    'airbnb-replies-show-listing-owner-name': {
      title: 'SympleHostから送ったAirbnbの返信がリスティング所有者の名前で表示される理由',
      description: 'SympleHostから送ったメッセージは、書いた共同ホストではなく、リスティングを所有するAirbnbアカウントの名前で表示されます。理由と、返信に署名を入れる回避策を説明します。',
    },
    'reviews-how-they-arrive-statuses-and-replying': {
      title: 'レビュー：届くまでの流れ、ステータス、返信',
      description: 'ゲストレビューがSympleHostに届く仕組み、各ステータスの意味、返信できる場所と期限、Partner APIの返信フィールドを説明します。',
    },
    'handle-multi-day-multi-service-requests': {
      title: '複数日・複数サービスのリクエストを受けて一度で請求する',
      description: 'ゲストからの複数日・複数サービスのリクエストを受け、スタッフの空きを確認してから、1つの見積もりと1回の支払い（オンラインまたは銀行振込）で確定します。',
    },
    'set-room-quantity-for-guesthouses-and-boutique-hotels': {
      title: '複数の客室があるゲストハウス・ブティックホテルを設定する',
      description: '1つの独立した物件として作成し、Number of units（ユニット数）を設定すると、SympleHostのカレンダーが在庫を管理します。',
    },
    'add-team-members-and-roles': {
      title: 'チームメンバーを追加し、権限を割り当てる',
      description: 'チームをSympleHostアカウントに招待し、役割ベースの権限で各メンバーが閲覧・操作できる範囲を管理します。',
    },
    'adding-a-listing-manually': {
      title: 'リスティングを手動で追加する',
      description: '物件情報、写真、設備、キャンセルポリシーを入力して、新しい宿泊リスティングを作成します。',
    },
    'adding-direct-bookings': {
      title: '直接予約を追加する',
      description: '自社サイト、リピーター、紹介などOTA外の予約をSympleHostに登録し、AirbnbやBooking.comの予約と同じカレンダーで管理します。',
    },
    'asia-pacific-str-overview': {
      title: 'アジア太平洋の民泊・短期賃貸市場 2026年版',
      description: '2026年のアジア太平洋の短期賃貸市場トレンド、Airbnbデータ、バリ、オーストラリア、インド、タイの宿泊運営者に起きている変化を解説します。',
    },
    'australia-nz-str-trends': {
      title: 'オーストラリア・ニュージーランドの短期賃貸市場 2026年版',
      description: '収益、稼働率、規制、AI活用など、ANZ地域の宿泊運営者が知っておくべき2026年の変化をまとめます。',
    },
    'bali-str-trends': {
      title: 'バリのAirbnb・バケーションレンタル市場 2026年版',
      description: '84,000件を超えるリスティング、平均稼働率、収益トレンド、上位ホストが差をつけているポイントを解説します。',
    },
    'beyond-pricing-integration': {
      title: 'SympleHost + Beyond Pricing 収益管理連携',
      description: 'Beyond Pricingの収益管理ワークフローとSympleHostのカレンダー、予約、運営管理をつなぐ予定の連携機能です。',
    },
    'symplehost-host-assistant-skill': {
      title: 'ClaudeでSympleHostホストアシスタント・スキルを使う',
      description: '無料のスキルをClaudeに追加すると、毎朝のブリーフィング、受信箱の整理と返信の下書き、レビューへの返信、料金変更、売上の確認を、変更前に必ず確認しながら行えます。',
    },
    'connect-symplehost-to-ai-assistants': {
      title: 'SympleHostをClaudeなどのAIアシスタントに接続する',
      description: 'MCP対応のAIツールから物件、予約、ゲスト情報を自然言語で確認し、返信作成やタスク管理を安全に支援させる方法を説明します。',
    },
    'connecting-messaging-integrations': {
      title: 'WhatsApp、Instagram、Facebook Messengerを接続する',
      description: 'WhatsApp Business、Instagram、Facebook MessengerをSympleHostに接続する手順を、Metaの認証画面や権限確認を含めて説明します。',
    },
    'create-and-assign-tasks': {
      title: 'チームにタスクを作成・割り当てる',
      description: '清掃、メンテナンス、カスタムタスクを作成し、担当者と期限を設定して運営をスムーズに管理します。',
    },
    'creating-a-reservation-manually': {
      title: '予約を手動で作成する',
      description: '手動予約の作成方法、予約ステータスの意味、カレンダー上での表示を確認します。',
    },
    'creating-and-managing-services': {
      title: 'サービスを作成・管理する',
      description: '体験、ツアー、送迎などの予約可能なサービスを宿泊リスティングと一緒に販売・管理します。',
    },
    'creating-your-account': {
      title: 'アカウント作成とオンボーディングを完了する',
      description: 'SympleHostに登録し、プロフィール、会社情報、チーム設定を数分で完了します。',
    },
    'direct-bookings-vacation-rentals': {
      title: 'バケーションレンタルで直接予約を増やす方法',
      description: 'OTA手数料を減らし利益率を上げるために、Airbnb依存を下げて直接予約チャネルを育てる実践ガイドです。',
    },
    'dynamic-pricing-short-term-rentals-sea': {
      title: '短期賃貸のダイナミックプライシング完全ガイド',
      description: '稼働率だけでは見えない価格設定の課題と、インドネシア、タイ、ベトナムの季節性・需要に合わせた価格調整を解説します。',
    },
    'facebook-marketing-vacation-rentals': {
      title: 'バケーションレンタル向けFacebookマーケティング',
      description: 'グループ、広告、Messenger自動化を使って、宿泊予約につながるFacebook運用を設計します。',
    },
    'faqs-account-and-setup': {
      title: 'アカウント・初期設定FAQ',
      description: '登録、ログイン、プロフィール・会社設定、アカウントセキュリティに関するよくある質問です。',
    },
    'faqs-bookings-and-calendar': {
      title: '予約・カレンダーFAQ',
      description: '予約作成、確定・キャンセル、ステータス、複数物件のカレンダー管理に関する質問です。',
    },
    'faqs-integrations-and-troubleshooting': {
      title: '連携・チャネル・レビュー・トラブルシューティングFAQ',
      description: 'AirbnbやBooking.com連携、レビュー管理、同期や表示に関するよくある問題をまとめました。',
    },
    'faqs-listings-and-pricing': {
      title: 'リスティング・料金・Number of units FAQ',
      description: 'リスティングの追加・編集・価格設定と、ゲストハウスやブティックホテルの Number of units の設定方法を説明します。',
    },
    'faqs-messaging-autopilot-guest-experience': {
      title: 'メッセージ・Autopilot・ゲスト体験FAQ',
      description: 'Messages、接続チャネル、翻訳、担当者設定、エスカレーション、Autopilotに関する質問です。',
    },
    'faqs-team-operations-payments': {
      title: 'チーム・運営・決済・WebサイトFAQ',
      description: '権限、タスク、自動化、Stripe決済、直接予約サイト、見積もり、通知に関する質問です。',
    },
    'guest-communication-whatsapp-automation-playbook': {
      title: 'ゲスト対応を拡張するWhatsApp自動化プレイブック',
      description: '返信を速くし、反復メッセージを減らし、ゲスト体験を改善するためのWhatsApp自動化ガイドです。',
    },
    'guest-reviews-to-bookings': {
      title: 'ゲストレビューを予約につなげる方法',
      description: '5つ星レビューを増やし、各チャネルで社会的証明として活用し、リピーター予約につなげる方法を解説します。',
    },
    'hidden-cost-managing-rentals-across-countries': {
      title: '複数国で宿泊施設を管理する隠れたコスト',
      description: '国をまたぐ短期賃貸運営が、標準化されたシステムなしでは高コストで不安定になる理由を説明します。',
    },
    'how-to-create-and-manage-quotations': {
      title: '見積もりを作成・管理する',
      description: 'プロフェッショナルな料金提案を作成し、ゲストに送信し、ステータスと支払いをSympleHost上で管理します。',
    },
    'import-listings-from-ota': {
      title: 'OTAからリスティングをインポートする',
      description: 'AirbnbやBooking.comの既存リスティングを取り込み、SympleHostで一から作り直す手間を省きます。',
    },
    'inbox-communicate-with-guests': {
      title: 'Messagesを使う：統合ゲスト受信箱',
      description: 'Messagesで会話を検索・絞り込み、担当者設定、エスカレーション、翻訳、返信を行う方法を説明します。',
    },
    'india-str-trends': {
      title: 'インドのバケーションレンタル・Airbnb市場 2026年版',
      description: '高成長が続くインド市場の需要、注目エリア、早期参入者の優位性を解説します。',
    },
    'instagram-marketing-vacation-rentals': {
      title: 'バケーションレンタル向けInstagramマーケティング',
      description: 'Reels、Stories、ハッシュタグ、問い合わせ自動化を使い、Instagramを予約獲得チャネルに育てます。',
    },
    'manage-bookings-and-calendar': {
      title: '予約とカレンダーを管理する',
      description: 'すべての予約を1つのカレンダーで確認し、手動予約を作成し、チェックイン・チェックアウトに合わせてステータスを更新します。',
    },
    'manual-guest-messaging-killing-margins': {
      title: '手動のゲスト対応が利益率を下げる理由',
      description: '遅い返信、反復質問、アップセル機会の損失、チームの詰まりが収益性に与える影響を説明します。',
    },
    'multi-channel-distribution-sea-rentals': {
      title: '東南アジア宿泊施設のマルチチャネル販売ガイド',
      description: 'Airbnb、Booking.com、直接予約、WhatsAppを併用しながら、二重予約や運営混乱を避ける方法を解説します。',
    },
    'navigating-symplehost': {
      title: 'SympleHostの画面構成と各機能の場所',
      description: 'サイドバー、主要セクション、設定画面を確認し、必要な機能に迷わずアクセスできるようにします。',
    },
    'onboard-new-property-under-an-hour': {
      title: '新しい物件を1時間以内にオンボーディングする方法',
      description: '新しいヴィラ、アパート、ゲストハウスを管理システムに追加するための実践的な1時間チェックリストです。',
    },
    'pricelabs-integration': {
      title: 'PriceLabsをSympleHostに連携する',
      description: 'PriceLabsとSympleHostを接続し、料金、空室、制限、予約、ブロック、収益管理設定を同期します。',
    },
    'set-up-payments-stripe': {
      title: '決済を設定する',
      description: 'お住まいの国で利用できる決済ゲートウェイを接続し、直接予約、サービス、ストア商品、支払いリンクの支払いを受け付けます。',
    },
    'set-up-pricing-and-rate-rules': {
      title: '料金とレートルールを設定する',
      description: '宿泊料金、季節別レートプラン、人数別料金を設定し、年間を通じて正しく価格管理します。',
    },
    'set-up-recurring-task-reminders': {
      title: '繰り返しタスクリマインダーを設定する',
      description: 'チェックアウト後清掃や月次点検などの反復タスクを自動化し、WhatsAppリマインダーを設定します。',
    },
    'setting-up-autopilot': {
      title: 'ゲストメッセージ用Autopilotを設定する',
      description: 'MessagesのAutopilotでアカウントモード、返信遅延、メッセージ自動化ルールを設定します。',
    },
    'setting-up-company-profile': {
      title: '会社プロフィールを設定する',
      description: '会社名、国、通貨、タイムゾーン、表示設定を登録し、SympleHostを自社運営に合わせます。',
    },
    'short-term-rental-metrics-hosts-should-track': {
      title: '短期賃貸ホストが追うべき12の指標',
      description: '稼働率、ADR、RevPAR、予約ペース、チャネル構成、返信時間、レビュー評価、運営コストなどの主要指標を解説します。',
    },
    'symplehost-partner-api-reference': {
      title: 'SympleHost Partner APIリファレンス',
      description: 'Partner APIの用途、公開データ、認証方式、完全なAPIリファレンスの開き方を説明します。',
    },
    'thailand-str-trends': {
      title: 'タイのバケーションレンタル・Airbnb市場 2026年版',
      description: '需要が供給を上回るタイ市場、主要エリアの収益データ、デジタルノマド需要の機会を解説します。',
    },
    'track-task-progress': {
      title: 'タスクの進捗と完了状況を追跡する',
      description: '完了、期限超過、進行中のタスクを確認し、担当者や日付で絞り込んで運営状況を把握します。',
    },
    'understanding-the-overview-dashboard': {
      title: '概要ダッシュボードを理解する',
      description: 'ダッシュボード上の各指標の意味と、毎日の確認起点としての使い方を説明します。',
    },
    'viewing-your-first-reservation': {
      title: '最初の予約を確認する',
      description: 'ゲスト予約が入ったときに予約詳細を開き、各項目を理解し、次に取るべき対応を確認します。',
    },
    'welcome-to-symplehost': {
      title: 'SympleHostへようこそ：最初の15分',
      description: 'SympleHostでできること、各機能の場所、最初に設定すべき項目を短時間で把握します。',
    },
    'what-is-revpar-short-term-rentals': {
      title: 'RevPARとは？東南アジアのホストが稼働率より重視すべき理由',
      description: 'RevPARの計算式、具体例、稼働率だけでは価格設定の弱さを見落とす理由をわかりやすく説明します。',
    },
  },
  id: {
    'get-ical-link-add-to-google-calendar': {
      title: 'Cara Mendapatkan Link iCal Listing dan Menambahkannya ke Google Calendar',
      description: 'Buat dan salin link iCal export listing dari tab Calendar sync di SympleHost, lalu tambahkan ke Google Calendar untuk melihat tanggal yang diblokir.',
    },
    'airbnb-replies-show-listing-owner-name': {
      title: 'Mengapa Airbnb Menampilkan Nama Pemilik Listing pada Balasan dari SympleHost',
      description: 'Airbnb menampilkan pesan dari SympleHost atas nama akun pemilik listing, bukan co-host yang menulisnya. Pelajari alasannya dan cara menandatangani balasan.',
    },
    'reviews-how-they-arrive-statuses-and-replying': {
      title: 'Ulasan: Cara Ulasan Masuk, Status, dan Membalas',
      description: 'Cara ulasan tamu masuk ke SympleHost, arti setiap status, di mana dan sampai kapan Anda bisa membalas, serta arti field balasan untuk pengguna Partner API.',
    },
    'handle-multi-day-multi-service-requests': {
      title: 'Menerima Permintaan Beberapa Layanan untuk Beberapa Hari dan Menagih Sekali',
      description: 'Terima permintaan beberapa layanan untuk beberapa hari, pastikan tim Anda tersedia, lalu kirim satu penawaran dan terima satu pembayaran, online atau transfer bank.',
    },
    'set-room-quantity-for-guesthouses-and-boutique-hotels': {
      title: 'Menyiapkan Guesthouse atau Hotel Butik dengan Beberapa Kamar',
      description: 'Buat satu properti mandiri (Standalone), atur Number of units, dan biarkan kalender SympleHost mengelola inventaris tersebut.',
    },
    'add-team-members-and-roles': {
      title: 'Menambahkan Anggota Tim dan Mengatur Peran',
      description: 'Undang tim ke akun SympleHost dan atur akses berdasarkan peran.',
    },
    'adding-a-listing-manually': {
      title: 'Menambahkan Listing Secara Manual',
      description: 'Buat listing baru dengan detail properti, foto, fasilitas, dan aturan pemesanan.',
    },
    'adding-direct-bookings': {
      title: 'Menambahkan Direct Booking',
      description: 'Catat booking dari website, tamu lama, atau referral di luar OTA.',
    },
    'asia-pacific-str-overview': {
      title: 'Gambaran Pasar Short-Term Rental Asia Pasifik 2026',
      description: 'Tren pasar STR Asia Pasifik, data Airbnb, dan perubahan untuk host di Bali, Australia, India, dan Thailand.',
    },
    'australia-nz-str-trends': {
      title: 'Tren Short-Term Rental Australia dan Selandia Baru 2026',
      description: 'Perubahan pendapatan, okupansi, regulasi, dan penggunaan AI untuk host di ANZ.',
    },
    'bali-str-trends': {
      title: 'Pasar Airbnb dan Vacation Rental Bali 2026',
      description: 'Data listing, okupansi, pendapatan, dan cara host terbaik membedakan operasional mereka.',
    },
    'beyond-pricing-integration': {
      title: 'Integrasi SympleHost + Beyond Pricing',
      description: 'Rencana integrasi revenue management Beyond Pricing dengan kalender, reservasi, dan operasional SympleHost.',
    },
    'symplehost-host-assistant-skill': {
      title: 'Menggunakan Skill SympleHost Host Assistant di Claude',
      description: 'Tambahkan skill gratis ke Claude untuk ringkasan harian, menyortir pesan dan membuat draf balasan, membalas ulasan, mengubah harga, dan menjawab pertanyaan pendapatan — selalu dengan persetujuan Anda.',
    },
    'connect-symplehost-to-ai-assistants': {
      title: 'Menghubungkan SympleHost ke Asisten AI seperti Claude',
      description: 'Gunakan tool AI berbasis MCP untuk membaca properti, reservasi, dan data tamu secara aman.',
    },
    'connecting-messaging-integrations': {
      title: 'Menghubungkan WhatsApp, Instagram, dan Facebook Messenger',
      description: 'Langkah menghubungkan channel Meta ke SympleHost, termasuk autentikasi dan izin akses.',
    },
    'create-and-assign-tasks': {
      title: 'Membuat dan Menugaskan Tugas ke Tim',
      description: 'Kelola tugas cleaning, maintenance, dan operasional dengan penanggung jawab serta tenggat waktu.',
    },
    'creating-a-reservation-manually': {
      title: 'Membuat Reservasi Secara Manual',
      description: 'Buat reservasi manual, pahami statusnya, dan lihat bagaimana booking muncul di kalender.',
    },
    'creating-and-managing-services': {
      title: 'Membuat dan Mengelola Layanan',
      description: 'Jual dan kelola layanan tambahan seperti pengalaman, tur, transportasi, atau produk tamu.',
    },
    'creating-your-account': {
      title: 'Membuat Akun dan Menyelesaikan Onboarding',
      description: 'Daftar ke SympleHost dan siapkan profil, perusahaan, serta tim dalam beberapa menit.',
    },
    'direct-bookings-vacation-rentals': {
      title: 'Cara Meningkatkan Direct Booking untuk Vacation Rental',
      description: 'Kurangi ketergantungan pada OTA dan bangun channel direct booking yang lebih menguntungkan.',
    },
    'dynamic-pricing-short-term-rentals-sea': {
      title: 'Panduan Dynamic Pricing untuk Short-Term Rental',
      description: 'Kelola harga berdasarkan musim dan permintaan di Indonesia, Thailand, Vietnam, dan Asia Tenggara.',
    },
    'facebook-marketing-vacation-rentals': {
      title: 'Facebook Marketing untuk Vacation Rental',
      description: 'Gunakan grup, iklan, dan Messenger automation untuk mendapatkan lebih banyak booking.',
    },
    'faqs-account-and-setup': {
      title: 'FAQ Akun dan Setup',
      description: 'Jawaban seputar pendaftaran, login, profil, perusahaan, dan keamanan akun.',
    },
    'faqs-bookings-and-calendar': {
      title: 'FAQ Booking dan Kalender',
      description: 'Pertanyaan umum tentang reservasi, pembatalan, status booking, dan kalender multi-properti.',
    },
    'faqs-integrations-and-troubleshooting': {
      title: 'FAQ Integrasi, Channel, Review, dan Troubleshooting',
      description: 'Masalah umum seputar Airbnb, Booking.com, review, sinkronisasi, dan tampilan data.',
    },
    'faqs-listings-and-pricing': {
      title: 'FAQ Listing, Harga, dan Number of units',
      description: 'Panduan cepat untuk listing, pricing, dan cara mengatur Number of units untuk guesthouse atau hotel butik.',
    },
    'faqs-messaging-autopilot-guest-experience': {
      title: 'FAQ Pesan, Autopilot, dan Pengalaman Tamu',
      description: 'Pertanyaan tentang Messages, channel terhubung, terjemahan, assignment, escalation, dan Autopilot.',
    },
    'faqs-team-operations-payments': {
      title: 'FAQ Tim, Operasional, Pembayaran, dan Website',
      description: 'Jawaban tentang peran, tugas, automasi, Stripe, direct booking website, quotation, dan notifikasi.',
    },
    'guest-communication-whatsapp-automation-playbook': {
      title: 'Playbook Automasi WhatsApp untuk Komunikasi Tamu',
      description: 'Percepat respons, kurangi pesan berulang, dan tingkatkan pengalaman tamu.',
    },
    'guest-reviews-to-bookings': {
      title: 'Mengubah Review Tamu menjadi Booking',
      description: 'Gunakan review bintang lima sebagai social proof dan dorong repeat booking.',
    },
    'hidden-cost-managing-rentals-across-countries': {
      title: 'Biaya Tersembunyi Mengelola Rental di Banyak Negara',
      description: 'Mengapa operasional lintas negara menjadi mahal dan rapuh tanpa sistem yang standar.',
    },
    'how-to-create-and-manage-quotations': {
      title: 'Membuat dan Mengelola Quotation',
      description: 'Buat penawaran profesional, kirim ke tamu, dan kelola status serta pembayaran di SympleHost.',
    },
    'import-listings-from-ota': {
      title: 'Mengimpor Listing dari OTA',
      description: 'Ambil listing Airbnb atau Booking.com yang sudah ada agar tidak perlu membuat semuanya dari nol.',
    },
    'inbox-communicate-with-guests': {
      title: 'Menggunakan Messages: inbox tamu terpadu',
      description: 'Cari, filter, tugaskan, eskalasi, terjemahkan, dan balas percakapan tamu dari channel terhubung.',
    },
    'india-str-trends': {
      title: 'Pasar Vacation Rental dan Airbnb India 2026',
      description: 'Permintaan, area pertumbuhan, dan peluang bagi host yang masuk lebih awal di India.',
    },
    'instagram-marketing-vacation-rentals': {
      title: 'Instagram Marketing untuk Vacation Rental',
      description: 'Gunakan Reels, Stories, hashtag, dan automasi inquiry untuk mendapatkan booking.',
    },
    'manage-bookings-and-calendar': {
      title: 'Mengelola Booking dan Kalender',
      description: 'Lihat semua reservasi, buat booking manual, dan perbarui status check-in serta check-out.',
    },
    'manual-guest-messaging-killing-margins': {
      title: 'Mengapa Pesan Tamu Manual Menggerus Margin',
      description: 'Dampak respons lambat, pertanyaan berulang, upsell yang hilang, dan bottleneck tim.',
    },
    'multi-channel-distribution-sea-rentals': {
      title: 'Panduan Distribusi Multi-Channel untuk Rental Asia Tenggara',
      description: 'Kelola Airbnb, Booking.com, direct booking, dan WhatsApp tanpa double booking.',
    },
    'navigating-symplehost': {
      title: 'Mengenal Navigasi dan Fitur SympleHost',
      description: 'Pahami sidebar, area utama, dan pengaturan agar cepat menemukan fitur yang dibutuhkan.',
    },
    'onboard-new-property-under-an-hour': {
      title: 'Onboarding Properti Baru dalam Kurang dari Satu Jam',
      description: 'Checklist praktis untuk menambahkan villa, apartemen, atau guesthouse baru ke sistem.',
    },
    'pricelabs-integration': {
      title: 'Menghubungkan PriceLabs ke SympleHost',
      description: 'Sinkronkan harga, ketersediaan, batasan, reservasi, blokir tanggal, dan revenue management.',
    },
    'set-up-payments-stripe': {
      title: 'Menyiapkan Pembayaran',
      description: 'Hubungkan payment gateway yang tersedia di negara Anda untuk menerima pembayaran direct booking, layanan, produk toko, dan payment link.',
    },
    'set-up-pricing-and-rate-rules': {
      title: 'Menyiapkan Harga dan Rate Rules',
      description: 'Atur harga malam, seasonal rate, dan biaya tambahan agar pricing tetap akurat.',
    },
    'set-up-recurring-task-reminders': {
      title: 'Menyiapkan Pengingat Tugas Berulang',
      description: 'Otomatiskan tugas seperti cleaning setelah check-out dan inspeksi bulanan.',
    },
    'setting-up-autopilot': {
      title: 'Menyiapkan Autopilot untuk Pesan Tamu',
      description: 'Atur mode Autopilot, jeda respons, dan aturan message automation untuk guest messaging.',
    },
    'setting-up-company-profile': {
      title: 'Menyiapkan Profil Perusahaan',
      description: 'Atur nama perusahaan, negara, mata uang, timezone, dan tampilan workspace.',
    },
    'short-term-rental-metrics-hosts-should-track': {
      title: '12 Metrik Short-Term Rental yang Perlu Dipantau Host',
      description: 'Okupansi, ADR, RevPAR, booking pace, channel mix, response time, review, dan biaya operasional.',
    },
    'symplehost-partner-api-reference': {
      title: 'Referensi SympleHost Partner API',
      description: 'Kegunaan Partner API, data publik, autentikasi, dan cara membuka referensi API lengkap.',
    },
    'thailand-str-trends': {
      title: 'Pasar Vacation Rental dan Airbnb Thailand 2026',
      description: 'Data permintaan, pendapatan area utama, dan peluang dari digital nomad di Thailand.',
    },
    'track-task-progress': {
      title: 'Melacak Progress dan Penyelesaian Tugas',
      description: 'Pantau tugas selesai, terlambat, dan sedang berjalan berdasarkan penanggung jawab atau tanggal.',
    },
    'understanding-the-overview-dashboard': {
      title: 'Memahami Overview Dashboard',
      description: 'Pahami arti metrik dashboard dan cara menggunakannya sebagai titik awal harian.',
    },
    'viewing-your-first-reservation': {
      title: 'Melihat Reservasi Pertama Anda',
      description: 'Buka detail reservasi, pahami setiap bagian, dan tentukan langkah berikutnya.',
    },
    'pricing-markup-and-taxes-indonesia': {
      title: 'Harga Berapa yang Harus Saya Pasang? Markup, Komisi OTA, dan Pajak di Indonesia',
      description: 'Cara harga di SympleHost menjadi harga tamu dan pendapatan Anda. Hitung markup untuk menutup komisi OTA dan periksa PBJT, dengan contoh dalam Rupiah.',
    },
    'welcome-to-symplehost': {
      title: 'Selamat Datang di SympleHost: 15 Menit Pertama',
      description: 'Pelajari apa yang bisa dilakukan SympleHost, lokasi fitur utama, dan setup pertama.',
    },
    'what-is-revpar-short-term-rentals': {
      title: 'Apa itu RevPAR dan Mengapa Lebih Penting dari Okupansi',
      description: 'Rumus RevPAR, contoh sederhana, dan alasan okupansi saja bisa menutupi masalah pricing.',
    },
  },
};

export function getCategoryTitle(category: { id: string; data: { title: string } }, locale: Locale): string {
  return categoryCopy[locale][category.id]?.title ?? category.data.title;
}

export function getCategoryDescription(
  category: { id: string; data: { description?: string } },
  locale: Locale,
): string | undefined {
  return categoryCopy[locale][category.id]?.description ?? category.data.description;
}

export function getSectionTitle(section: string, locale: Locale): string {
  return sectionCopy[locale][section] ?? section;
}

export function getArticleTitle(article: { id: string; data: { title: string } }, locale: Locale): string {
  return articleCopy[locale][article.id]?.title ?? article.data.title;
}

export function getArticleDescription(
  article: { id: string; data: { description?: string } },
  locale: Locale,
): string | undefined {
  return articleCopy[locale][article.id]?.description ?? article.data.description;
}

export function countLabel(count: number, singular: string, plural: string, locale: Locale): string {
  if (locale === 'jp') return `${count}件`;
  if (locale === 'id') return `${count} ${singular}`;
  return `${count} ${count === 1 ? singular : plural}`;
}
