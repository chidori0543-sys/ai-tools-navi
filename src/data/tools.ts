export type Category = {
  slug: string;
  name: string;
  nameEn: string;
  icon: string;
  description: string;
};

export type Tool = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string[];
  tier: "A" | "B";
  commission: string;
  commissionType: "recurring" | "first-year" | "one-time";
  pricing: string;
  pricingNote?: string;
  affiliateUrl: string;
  officialUrl: string;
  features: string[];
  pros: string[];
  cons: string[];
  rating: number;
  useCases: string[];
  icon: string;
  color: string;
};

export const categories: Category[] = [
  {
    slug: "writing",
    name: "AIライティング",
    nameEn: "AI Writing",
    icon: "✍️",
    description:
      "ブログ記事、広告コピー、SNS投稿などを自動生成するAIツール",
  },
  {
    slug: "image",
    name: "画像生成AI",
    nameEn: "Image Generation",
    icon: "🎨",
    description:
      "テキストから高品質な画像・イラストを生成するAIツール",
  },
  {
    slug: "video",
    name: "動画生成・編集",
    nameEn: "Video AI",
    icon: "🎬",
    description: "動画の自動生成・編集・字幕付けなどを行うAIツール",
  },
  {
    slug: "seo",
    name: "SEO・マーケティング",
    nameEn: "SEO & Marketing",
    icon: "📈",
    description:
      "検索順位の最適化やコンテンツマーケティングを支援するAIツール",
  },
  {
    slug: "coding",
    name: "コーディング支援",
    nameEn: "AI Coding",
    icon: "💻",
    description:
      "コード自動生成・バグ修正・リファクタリングを支援するAIツール",
  },
  {
    slug: "productivity",
    name: "生産性・ビジネス",
    nameEn: "Productivity",
    icon: "⚡",
    description:
      "業務効率化・ドキュメント管理・プロジェクト管理のAIツール",
  },
  {
    slug: "general",
    name: "汎用AIアシスタント",
    nameEn: "General AI",
    icon: "🤖",
    description:
      "対話型の汎用AIアシスタント。質問応答からコンテンツ生成まで",
  },
  {
    slug: "research",
    name: "リサーチ・分析",
    nameEn: "Research & Analysis",
    icon: "🔍",
    description: "情報検索・データ分析・市場調査を支援するAIツール",
  },
];

export const tools: Tool[] = [
  {
    slug: "jasper-ai",
    name: "Jasper AI",
    tagline: "企業向けNo.1 AIライティングツール",
    description:
      "Jasperは企業のマーケティングチーム向けに設計されたAIライティングプラットフォームです。ブランドボイスを学習し、ブログ記事、広告コピー、SNS投稿、メールなどを高品質に自動生成。50以上の言語に対応し、SEO最適化機能も搭載。Fortune 500企業の多くが導入しており、マーケティング効率を10倍に向上させます。",
    category: ["writing", "seo"],
    tier: "A",
    commission: "30%",
    commissionType: "recurring",
    pricing: "$49/月〜",
    pricingNote: "7日間無料トライアルあり",
    affiliateUrl: "https://jasper.ai?fpr=aitools-navi",
    officialUrl: "https://jasper.ai",
    features: [
      "ブランドボイス学習",
      "50+言語対応",
      "SEO最適化モード",
      "テンプレート50種以上",
      "Chrome拡張",
      "チームコラボレーション",
      "APIアクセス",
    ],
    pros: [
      "30%の継続報酬で安定収入",
      "企業向けで高単価（$49〜/月）",
      "ブランドトーンの再現精度が高い",
      "日本語対応が優秀",
    ],
    cons: [
      "個人利用にはやや高価",
      "最初の学習設定に時間がかかる",
      "無料プランなし",
    ],
    rating: 4.8,
    useCases: [
      "マーケティングチームのコンテンツ量産",
      "多言語ブログ運営",
      "広告コピーのA/Bテスト",
    ],
    icon: "✍️",
    color: "#f97316",
  },
  {
    slug: "copy-ai",
    name: "Copy.ai",
    tagline: "マーケター必携のAIコピーライティング",
    description:
      "Copy.aiは、営業メール、ブログ、SNS投稿、製品説明文などを瞬時に生成するAIツールです。直感的なUIで初心者でも簡単に使え、GTM（Go-to-Market）ワークフロー全体をAIで自動化。営業パイプラインの構築からコンテンツ制作まで、マーケティング業務を劇的に効率化します。",
    category: ["writing"],
    tier: "A",
    commission: "45%",
    commissionType: "first-year",
    pricing: "$49/月〜",
    pricingNote: "無料プランあり（2,000ワード/月）",
    affiliateUrl: "https://copy.ai?via=aitools-navi",
    officialUrl: "https://copy.ai",
    features: [
      "無料プランあり",
      "GTMワークフロー",
      "90+コピーテンプレート",
      "ブランドボイス設定",
      "API連携",
      "チーム管理",
    ],
    pros: [
      "45%報酬（初年度）は業界最高クラス",
      "無料プランで始められる",
      "UIが直感的で初心者に優しい",
      "営業用途にも強い",
    ],
    cons: [
      "無料プランは制限が厳しい",
      "長文記事の品質はJasperに劣る",
      "日本語はやや不安定",
    ],
    rating: 4.5,
    useCases: [
      "営業メールの自動生成",
      "SNS投稿の量産",
      "LP（ランディングページ）コピー",
    ],
    icon: "📝",
    color: "#8b5cf6",
  },
  {
    slug: "notion-ai",
    name: "Notion AI",
    tagline: "ドキュメント作成を10倍速に",
    description:
      "Notion AIは、人気のオールインワンワークスペース「Notion」に統合されたAI機能です。ドキュメント要約、文章改善、翻訳、ブレスト、タスク自動化など、日常業務をAIがシームレスにサポート。既存のNotionワークスペースとの統合で、情報管理とAI活用を同時に実現します。",
    category: ["productivity", "writing"],
    tier: "A",
    commission: "50%",
    commissionType: "first-year",
    pricing: "$10/月〜",
    pricingNote: "Notion Plus以上で利用可能",
    affiliateUrl: "https://notion.so?r=aitools-navi",
    officialUrl: "https://notion.so",
    features: [
      "ドキュメント要約",
      "文章リライト",
      "翻訳機能",
      "アクションアイテム抽出",
      "データベースオートフィル",
      "Q&A機能",
    ],
    pros: [
      "50%報酬は最高レベル",
      "Notionユーザー基盤が巨大",
      "月$10と手頃で成約率が高い",
      "90日間のクッキー期間",
    ],
    cons: [
      "Notion非ユーザーには訴求しにくい",
      "AI単体では使えない（Notion契約が前提）",
      "高度な文章生成には不向き",
    ],
    rating: 4.6,
    useCases: [
      "チームの議事録自動化",
      "プロジェクト管理のAI補助",
      "ナレッジベースの構築",
    ],
    icon: "📋",
    color: "#000000",
  },
  {
    slug: "surfer-seo",
    name: "Surfer SEO",
    tagline: "データ駆動型SEO最適化の決定版",
    description:
      "Surfer SEOは、AIを活用したSEOコンテンツ最適化ツールです。SERP分析、コンテンツエディター、キーワードリサーチ、内部リンク提案など、SEO記事作成に必要な機能を網羅。リアルタイムでコンテンツスコアを表示し、検索上位を獲得するための具体的な改善提案を行います。",
    category: ["seo"],
    tier: "A",
    commission: "25%",
    commissionType: "recurring",
    pricing: "$89/月〜",
    pricingNote: "年払いで20%OFF",
    affiliateUrl: "https://surferseo.com?fpr=aitools-navi",
    officialUrl: "https://surferseo.com",
    features: [
      "コンテンツスコアリング",
      "SERP Analyzer",
      "キーワードリサーチ",
      "内部リンク提案",
      "AIライター統合",
      "WordPress連携",
    ],
    pros: [
      "25%継続報酬で高単価",
      "SEO担当者には必須級ツール",
      "データに基づいた改善提案",
      "Jasperとの連携が強力",
    ],
    cons: [
      "初心者にはやや難易度が高い",
      "価格が高め",
      "英語圏のデータが中心",
    ],
    rating: 4.7,
    useCases: [
      "SEO記事の最適化",
      "競合コンテンツ分析",
      "コンテンツ戦略の立案",
    ],
    icon: "🏄",
    color: "#10b981",
  },
  {
    slug: "midjourney",
    name: "Midjourney",
    tagline: "最高品質のAI画像生成",
    description:
      "Midjourneyは、テキストプロンプトから驚くほど美しい画像を生成するAIツールです。アート、写真風、イラストなど多様なスタイルに対応し、クリエイターやデザイナーに絶大な支持を受けています。V6では写真との見分けがつかないレベルの品質を実現。",
    category: ["image"],
    tier: "B",
    commission: "25%",
    commissionType: "one-time",
    pricing: "$10/月〜",
    pricingNote: "Web版・Discord版で利用可能",
    affiliateUrl: "https://midjourney.com?ref=aitools-navi",
    officialUrl: "https://midjourney.com",
    features: [
      "テキストから画像生成",
      "スタイルリファレンス",
      "画像のバリエーション",
      "アップスケール",
      "インペインティング",
      "Web UI",
    ],
    pros: [
      "画像品質は業界トップ",
      "月$10と手頃",
      "クリエイター需要が高い",
    ],
    cons: [
      "アフィリエイトは1回限り",
      "商用利用の制限あり（Basic）",
      "日本語プロンプトの精度",
    ],
    rating: 4.9,
    useCases: [
      "ブログのアイキャッチ作成",
      "SNS用ビジュアル制作",
      "コンセプトアート",
    ],
    icon: "🎨",
    color: "#3b82f6",
  },
  {
    slug: "chatgpt-plus",
    name: "ChatGPT Plus",
    tagline: "世界で最も使われているAIアシスタント",
    description:
      "OpenAIのChatGPT Plusは、GPT-4oをベースにした最強の汎用AIアシスタントです。文章生成、コード作成、データ分析、画像生成（DALL·E）、Web検索、ファイル分析など万能。カスタムGPTでの特化型アシスタント作成も可能で、あらゆる業務を変革します。",
    category: ["general", "writing", "coding"],
    tier: "B",
    commission: "~15%",
    commissionType: "recurring",
    pricing: "$20/月",
    pricingNote: "無料版あり（GPT-4o mini）",
    affiliateUrl: "https://chat.openai.com?ref=aitools-navi",
    officialUrl: "https://chat.openai.com",
    features: [
      "GPT-4o搭載",
      "DALL·E画像生成",
      "Web検索",
      "ファイル分析",
      "カスタムGPT",
      "APIアクセス",
      "プラグイン",
    ],
    pros: [
      "知名度No.1で説明不要",
      "万能性が最も高い",
      "無料版からのアップグレード導線",
    ],
    cons: [
      "アフィリエイト条件がやや不透明",
      "競合記事が非常に多い",
      "APIは別料金",
    ],
    rating: 4.8,
    useCases: [
      "万能AIアシスタント",
      "コンテンツ制作全般",
      "プログラミング支援",
    ],
    icon: "🤖",
    color: "#10a37f",
  },
  {
    slug: "claude-pro",
    name: "Claude Pro",
    tagline: "安全性と精度を極めた次世代AI",
    description:
      "Anthropic社のClaude Proは、長文処理と論理的推論に優れたAIアシスタントです。200Kトークンの超長文コンテキスト、正確な事実確認、安全性重視の設計が特徴。ビジネス文書の作成、コード生成、データ分析などで高い精度を発揮します。",
    category: ["general", "writing", "coding"],
    tier: "B",
    commission: "15%",
    commissionType: "recurring",
    pricing: "$20/月",
    pricingNote: "無料版あり",
    affiliateUrl: "https://claude.ai?ref=aitools-navi",
    officialUrl: "https://claude.ai",
    features: [
      "200Kトークンコンテキスト",
      "高精度な推論",
      "コード生成",
      "ファイル分析",
      "安全性重視",
      "APIアクセス",
    ],
    pros: [
      "15%継続報酬",
      "長文処理能力が最高",
      "正確性でChatGPTを上回る場面も",
      "急成長中で注目度が高い",
    ],
    cons: [
      "日本での知名度がまだ低い",
      "画像生成機能なし",
      "カスタマイズ性はやや低い",
    ],
    rating: 4.7,
    useCases: [
      "長文ドキュメント作成",
      "学術・リサーチ用途",
      "安全性重視のビジネス利用",
    ],
    icon: "🧠",
    color: "#d4a574",
  },
  {
    slug: "runway-ml",
    name: "Runway ML",
    tagline: "プロ品質のAI動画生成・編集",
    description:
      "Runway MLは、テキストや画像から動画を生成できる革新的なAIツールです。Gen-3 Alphaモデルにより、映画品質のAI動画生成が可能に。背景除去、モーションブラシ、インペインティングなど30以上のAIツールを搭載し、映像制作のワークフローを根本から変えます。",
    category: ["video", "image"],
    tier: "B",
    commission: "20%",
    commissionType: "recurring",
    pricing: "$15/月〜",
    pricingNote: "無料トライアルあり",
    affiliateUrl: "https://runwayml.com?ref=aitools-navi",
    officialUrl: "https://runwayml.com",
    features: [
      "テキスト→動画生成",
      "画像→動画変換",
      "背景除去",
      "モーションブラシ",
      "30+AIツール内蔵",
      "4K出力対応",
    ],
    pros: [
      "AI動画の品質はトップクラス",
      "多機能で用途が広い",
      "20%継続報酬",
    ],
    cons: [
      "GPUクレジット消費が早い",
      "長尺動画の生成は割高",
      "学習コストがやや高い",
    ],
    rating: 4.6,
    useCases: [
      "YouTubeコンテンツ制作",
      "広告動画の自動生成",
      "映像制作のプリビズ",
    ],
    icon: "🎬",
    color: "#4f46e5",
  },
  {
    slug: "canva-pro",
    name: "Canva Pro",
    tagline: "デザインをAIで誰でもプロ級に",
    description:
      "Canva Proは、AIを搭載したオンラインデザインツールです。Magic Write、Magic Eraser、テキスト→画像生成などのAI機能に加え、1億点以上の素材、数千のテンプレートを利用可能。SNS投稿、プレゼン、動画、Webサイトまで、あらゆるビジュアルコンテンツをノーコードで作成できます。",
    category: ["image", "productivity"],
    tier: "A",
    commission: "25-36%",
    commissionType: "one-time",
    pricing: "$15/月",
    pricingNote: "無料版あり、30日間トライアル",
    affiliateUrl: "https://canva.com/affiliates?ref=aitools-navi",
    officialUrl: "https://canva.com",
    features: [
      "Magic Write (AI文章)",
      "Magic Eraser",
      "テキスト→画像生成",
      "1億+素材",
      "テンプレート数千種",
      "SNS直接投稿",
    ],
    pros: [
      "36%報酬（年額プラン）は高い",
      "知名度が圧倒的",
      "無料版からの導線が強力",
      "すべてのレベルのユーザーに訴求可",
    ],
    cons: [
      "1回限りの報酬",
      "高度なデザインには不向き",
      "Proの差別化ポイントが伝わりにくい",
    ],
    rating: 4.7,
    useCases: [
      "SNSバナー・投稿作成",
      "プレゼン資料",
      "YouTube サムネイル",
    ],
    icon: "🖌️",
    color: "#00c4cc",
  },
  {
    slug: "writesonic",
    name: "Writesonic",
    tagline: "SEO特化型AIライティング",
    description:
      "Writesonicは、SEOに最適化された記事を自動生成するAIライティングツールです。GPT-4ベースのChatsonic、記事生成、パラフレーズ、ランディングページ作成など100以上のテンプレートを搭載。Surfer SEOとの連携で、検索上位を狙える記事を効率的に量産できます。",
    category: ["writing", "seo"],
    tier: "B",
    commission: "30%",
    commissionType: "recurring",
    pricing: "$20/月〜",
    pricingNote: "無料トライアルあり",
    affiliateUrl: "https://writesonic.com?ref=aitools-navi",
    officialUrl: "https://writesonic.com",
    features: [
      "SEO最適化記事生成",
      "Chatsonic (対話型AI)",
      "100+テンプレート",
      "パラフレーズ",
      "ランディングページ生成",
      "API",
    ],
    pros: [
      "30%継続報酬",
      "SEOとの親和性が高い",
      "Surfer SEO連携で差別化",
    ],
    cons: [
      "日本語品質はJasperに劣る",
      "UIがやや複雑",
      "ワード制限あり",
    ],
    rating: 4.3,
    useCases: [
      "SEOブログ記事の量産",
      "LP作成",
      "メールマーケティング",
    ],
    icon: "🚀",
    color: "#5b21b6",
  },
  {
    slug: "grammarly",
    name: "Grammarly",
    tagline: "英文チェック×AIで完璧な文章を",
    description:
      "Grammarlyは、AIによる英文校正・リライト・トーン調整ツールです。文法チェック、スペルチェックに加え、AIによる文章全体のリライト、トーンの自動調整、盗作チェックも搭載。ビジネス英語を使うすべての人に必須のツールです。",
    category: ["writing", "productivity"],
    tier: "B",
    commission: "$25/件",
    commissionType: "one-time",
    pricing: "$12/月〜",
    pricingNote: "無料版あり",
    affiliateUrl: "https://grammarly.com?ref=aitools-navi",
    officialUrl: "https://grammarly.com",
    features: [
      "文法・スペルチェック",
      "AIリライト",
      "トーン調整",
      "盗作チェック",
      "Chrome/Office拡張",
      "チーム管理",
    ],
    pros: [
      "認知度が圧倒的に高い",
      "無料版からのアップグレード率が高い",
      "すべての英語ユーザーが対象",
    ],
    cons: [
      "1件$25の固定報酬",
      "日本語対応なし",
      "競合記事が非常に多い",
    ],
    rating: 4.6,
    useCases: [
      "ビジネス英語メール",
      "英語ブログ執筆",
      "学術論文チェック",
    ],
    icon: "✅",
    color: "#15c39a",
  },
  {
    slug: "github-copilot",
    name: "GitHub Copilot",
    tagline: "AIペアプログラマーの決定版",
    description:
      "GitHub Copilotは、OpenAI Codexをベースにしたコード自動生成AIです。VS Code、JetBrains、Neovimなど主要エディタに対応し、コメントや関数名から最適なコードを提案。コードレビュー、テスト生成、ドキュメント作成もAIがサポートします。",
    category: ["coding"],
    tier: "B",
    commission: "20%",
    commissionType: "recurring",
    pricing: "$10/月〜",
    pricingNote: "学生・OSS開発者は無料",
    affiliateUrl: "https://github.com/features/copilot?ref=aitools-navi",
    officialUrl: "https://github.com/features/copilot",
    features: [
      "コード自動補完",
      "関数自動生成",
      "テストコード生成",
      "ドキュメント生成",
      "マルチエディタ対応",
      "チャット機能",
    ],
    pros: [
      "開発者にとって必須級",
      "生産性30-50%向上",
      "月$10で成約率が高い",
    ],
    cons: [
      "非プログラマーには訴求できない",
      "コードの正確性は100%ではない",
      "セキュリティ懸念の声も",
    ],
    rating: 4.7,
    useCases: [
      "日常のコーディング",
      "新しい言語の学習",
      "テスト自動化",
    ],
    icon: "👨‍💻",
    color: "#000000",
  },
  {
    slug: "perplexity-pro",
    name: "Perplexity Pro",
    tagline: "AIリサーチエンジンの革命児",
    description:
      "Perplexity Proは、リアルタイムWeb検索とAI回答を組み合わせた次世代リサーチツールです。質問に対してソース付きの正確な回答を即座に提供。Pro Search機能では複雑な質問を段階的に分析し、学術論文やニュースも含めた包括的な回答を生成します。",
    category: ["research", "general"],
    tier: "B",
    commission: "20%",
    commissionType: "recurring",
    pricing: "$20/月",
    pricingNote: "無料版あり（1日5回のPro Search）",
    affiliateUrl: "https://perplexity.ai?ref=aitools-navi",
    officialUrl: "https://perplexity.ai",
    features: [
      "リアルタイムWeb検索",
      "ソース付き回答",
      "Pro Search（深掘り検索）",
      "ファイルアップロード分析",
      "Collection機能",
      "API",
    ],
    pros: [
      "20%継続報酬",
      "「AI検索」の分野で一人勝ち",
      "情報の正確性が高い",
    ],
    cons: [
      "ChatGPTとの差別化が必要",
      "日本での認知度がまだ低い",
      "クリエイティブ用途には不向き",
    ],
    rating: 4.5,
    useCases: [
      "リサーチ・情報収集",
      "学術調査",
      "ファクトチェック",
    ],
    icon: "🔍",
    color: "#20808d",
  },
  {
    slug: "descript",
    name: "Descript",
    tagline: "文字起こしから動画編集まで",
    description:
      "Descriptは、テキストベースの動画・音声編集ツールです。AI文字起こしを編集するだけで動画を自動カット。Filler Word除去、Eye Contact補正、スタジオサウンド化などAI機能が充実。ポッドキャスターやYouTuberに大人気です。",
    category: ["video"],
    tier: "B",
    commission: "15%",
    commissionType: "recurring",
    pricing: "$24/月〜",
    pricingNote: "無料版あり（1時間/月）",
    affiliateUrl: "https://descript.com?ref=aitools-navi",
    officialUrl: "https://descript.com",
    features: [
      "テキストベース動画編集",
      "AI文字起こし",
      "Filler Word自動除去",
      "Eye Contact補正",
      "スタジオサウンド化",
      "画面録画",
    ],
    pros: [
      "15%継続報酬",
      "革新的なUIで差別化が容易",
      "YouTube・ポッドキャスト層に訴求",
    ],
    cons: [
      "報酬率がやや低い",
      "高度な編集にはPremiere等が必要",
      "日本語文字起こし精度",
    ],
    rating: 4.4,
    useCases: [
      "YouTube動画編集",
      "ポッドキャスト制作",
      "オンライン講座作成",
    ],
    icon: "🎙️",
    color: "#1e293b",
  },
  {
    slug: "gemini-advanced",
    name: "Gemini Advanced",
    tagline: "Googleの最先端AI",
    description:
      "Gemini AdvancedはGoogleが開発した最新のマルチモーダルAIです。テキスト、画像、音声、動画、コードを統合的に理解・生成。Google Workspace連携で、Gmail、Docs、Sheets、SlidesでAIアシスタントが利用可能。2TBのGoogle Oneストレージも付属します。",
    category: ["general", "productivity"],
    tier: "B",
    commission: "~15%",
    commissionType: "recurring",
    pricing: "$20/月",
    pricingNote: "Google One AI Premium プラン",
    affiliateUrl: "https://gemini.google.com?ref=aitools-navi",
    officialUrl: "https://gemini.google.com",
    features: [
      "マルチモーダル理解",
      "Google Workspace連携",
      "2TB Oneストレージ",
      "コード生成",
      "画像生成 (Imagen)",
      "リアルタイム情報",
    ],
    pros: [
      "Googleエコシステムとの統合",
      "2TBストレージのお得感",
      "マルチモーダルの精度が高い",
    ],
    cons: [
      "アフィリエイトプログラムが限定的",
      "ChatGPTとの差別化が難しい",
      "日本語性能にムラがある",
    ],
    rating: 4.4,
    useCases: [
      "Google Workspace効率化",
      "マルチモーダル分析",
      "日常のAIアシスタント",
    ],
    icon: "💎",
    color: "#4285f4",
  },
];

export function getToolsByCategory(categorySlug: string): Tool[] {
  return tools.filter((t) => t.category.includes(categorySlug));
}

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getTopTools(count: number = 6): Tool[] {
  return [...tools].sort((a, b) => b.rating - a.rating).slice(0, count);
}

export function getTierATools(): Tool[] {
  return tools.filter((t) => t.tier === "A");
}
