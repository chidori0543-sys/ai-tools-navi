# 🤖 AIツールナビ

> AIツールのアフィリエイト比較サイト＋自動コンテンツ生成パイプライン

## 📖 概要

**AIツールナビ**は、最新のAIツールを日本語で比較・紹介するアフィリエイトサイトです。  
GitHub Actions による**完全自動化パイプライン**で、記事生成からデプロイ、SNS投稿まで毎日自動実行されます。

## ✨ 機能

- 🏠 **AIツール比較サイト** — 15種類以上のAIツールを分かりやすく紹介
- 📝 **記事自動生成** — OpenAI API で毎日新しい記事を自動作成
- 🐦 **X (Twitter) 自動投稿** — ツール紹介ツイートを定期的に自動投稿
- 🚀 **自動デプロイ** — GitHub Pages へ毎日自動ビルド＆デプロイ
- 💰 **アフィリエイトリンク** — 各ツールのアフィリエイトリンクを自動挿入

## 🛠 技術スタック

| カテゴリ | 技術 |
|---------|------|
| フロントエンド | Next.js, React, TypeScript, Tailwind CSS |
| 記事生成 | Python, OpenAI API (gpt-4o-mini) |
| SNS投稿 | Python, Tweepy |
| CI/CD | GitHub Actions |
| ホスティング | GitHub Pages |

## 📁 ファイル構成

```
ai-tools-navi/
├── .github/
│   └── workflows/
│       └── deploy.yml          # 自動化ワークフロー
├── bot/
│   ├── generate_article.py     # 記事自動生成スクリプト
│   ├── x_bot.py                # X 自動投稿ボット
│   ├── tools_data.json         # ツールデータ（ボット用）
│   └── requirements.txt        # Python依存パッケージ
├── src/
│   ├── app/                    # Next.js App Router
│   ├── components/             # Reactコンポーネント
│   ├── data/
│   │   ├── tools.ts            # ツールデータ（サイト用）
│   │   └── articles.ts         # 自動生成記事データ
│   └── lib/                    # ユーティリティ
├── public/                     # 静的ファイル
├── .env.example                # 環境変数テンプレート
├── .gitignore
├── package.json
└── README.md
```

## 🚀 セットアップ

### 1. リポジトリをクローン

```bash
git clone https://github.com/yourusername/ai-tools-navi.git
cd ai-tools-navi
```

### 2. 依存パッケージのインストール

```bash
# Node.js
npm install

# Python
pip install -r bot/requirements.txt
```

### 3. 環境変数の設定

```bash
cp .env.example .env
# .env を編集して各APIキーを設定
```

### 4. ローカル開発

```bash
npm run dev
```

http://localhost:3000 でサイトを確認できます。

## 🔄 自動化パイプライン

GitHub Actions が毎日 **6:00 AM (JST)** に以下を自動実行します：

1. **記事生成** — `bot/generate_article.py` が OpenAI API で新しい記事を生成
2. **コミット** — 生成された記事を `src/data/articles.ts` に追記してコミット
3. **ビルド＆デプロイ** — Next.js をビルドして GitHub Pages にデプロイ
4. **X 投稿** — `bot/x_bot.py` がツール紹介ツイートを投稿

### 手動実行

GitHub リポジトリの **Actions** タブから `workflow_dispatch` で手動実行も可能です。

## ⚙️ 環境変数

| 変数名 | 説明 | 必須 |
|--------|------|------|
| `OPENAI_API_KEY` | OpenAI API キー | ✅ |
| `X_API_KEY` | X (Twitter) API Key | ✅ |
| `X_API_SECRET` | X API Secret | ✅ |
| `X_ACCESS_TOKEN` | X Access Token | ✅ |
| `X_ACCESS_SECRET` | X Access Token Secret | ✅ |
| `POST_INTERVAL_HOURS` | X 投稿間隔（時間） | ❌ (デフォルト: 6) |
| `SITE_URL` | サイトURL | ❌ |

> **GitHub Actions で使う場合:** リポジトリの Settings → Secrets and variables → Actions にシークレットを追加してください。

## 📝 記事の自動生成

### テンプレート

3種類の記事テンプレートを日替わりでローテーション：

1. **比較記事** — 「〇〇 vs △△ 徹底比較」
2. **始め方ガイド** — 「【2026年版】〇〇の始め方ガイド」
3. **正直レビュー** — 「〇〇を使ってみた！正直レビュー」

### 手動で記事を生成

```bash
export OPENAI_API_KEY=your_key
python bot/generate_article.py
```

## 🐦 X ボット

### テンプレート

22種類以上のツイートテンプレートからランダムに選択して投稿します。

### 手動実行

```bash
# ドライラン（投稿しない）
python bot/x_bot.py --dry-run

# 1回だけ投稿
python bot/x_bot.py --once

# 定期投稿（デフォルト6時間間隔）
python bot/x_bot.py

# カスタム間隔
python bot/x_bot.py --interval 3
```

## 🔧 ツールの追加方法

### 1. サイトデータに追加

`src/data/tools.ts` の `tools` 配列に新しいツールを追加：

```typescript
{
  slug: "new-tool",
  name: "New Tool",
  tagline: "キャッチコピー",
  // ... 他のフィールド
}
```

### 2. ボットデータに追加

`bot/tools_data.json` に新しいツールを追加：

```json
{
  "name": "New Tool",
  "tagline": "キャッチコピー",
  "features": ["機能1", "機能2", "機能3"],
  "commission": "20%",
  "url": "https://example.com?ref=aitools-navi"
}
```

## 🌐 デプロイ（GitHub Pages）

### 1. GitHub Pages の設定

1. リポジトリの **Settings** → **Pages** を開く
2. **Source** で「GitHub Actions」を選択

### 2. Next.js の設定

`next.config.mjs` に以下を追加（必要に応じて）：

```js
const nextConfig = {
  output: "export",
  basePath: "/ai-tools-navi",
  images: { unoptimized: true },
};
```

### 3. シークレットの設定

リポジトリの **Settings** → **Secrets and variables** → **Actions** に環境変数を追加。

### 4. デプロイ

`main` ブランチにプッシュすると自動デプロイされます。

## 📄 ライセンス

MIT License
