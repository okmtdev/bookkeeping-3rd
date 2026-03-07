# 簿記3級 仕訳マスター

簿記3級の仕訳問題を練習できるウェブアプリケーションです。
Next.js + Tailwind CSS で構築されており、ウェブ・タブレット・スマートフォンに対応しています。

## 機能

- **仕訳問題練習** — 分野別（商品売買、固定資産、決算整理など）・難易度別に問題を解ける
- **勘定科目の選択入力** — ドロップダウン＋検索で勘定科目を選択。5要素（資産・負債・純資産・収益・費用）で色分け表示
- **T字勘定の自動生成** — 仕訳入力時にT字勘定をリアルタイム表示。借方・貸方の仕組みを視覚的に理解
- **勘定科目辞書** — 勘定科目の逆引き検索。関連する仕訳例も表示
- **苦手分析チャート** — 分野別・勘定科目5要素別の正答率をグラフで可視化
- **ポイント解説** — 正解だけでなく「なぜその科目を使うのか」を丁寧に解説

## 技術スタック

- [Next.js](https://nextjs.org/) 14 (App Router, Static Export)
- [React](https://react.dev/) 18
- [Tailwind CSS](https://tailwindcss.com/) 3
- [TypeScript](https://www.typescriptlang.org/) 5
- localStorage によるデータ永続化（ログイン・データベース不要）

## ローカル開発

### 前提条件

- Node.js 18 以上
- npm, yarn, または pnpm

### セットアップ

```bash
# リポジトリをクローン
git clone <repository-url>
cd bookkeeping-3rd

# 依存パッケージをインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

### その他のコマンド

```bash
# 本番ビルド（静的エクスポート）
npm run build

# ビルド結果のプレビュー
npx serve out

# Lint チェック
npm run lint
```

## Google Cloud Storage へのデプロイ

このアプリは `next.config.js` で `output: 'export'` を設定しており、`npm run build` で `out/` ディレクトリに静的 HTML/CSS/JS が生成されます。

### 1. GCS バケットの作成

```bash
# プロジェクトIDを設定
export PROJECT_ID=your-project-id
export BUCKET_NAME=your-bucket-name

# バケットを作成
gsutil mb -p $PROJECT_ID -l asia-northeast1 gs://$BUCKET_NAME

# 静的ウェブサイトホスティングを有効化
gsutil web set -m index.html -e 404.html gs://$BUCKET_NAME

# 公開アクセスを許可
gsutil iam ch allUsers:objectViewer gs://$BUCKET_NAME
```

### 2. ビルド＆デプロイ

```bash
# ビルド
npm run build

# out/ ディレクトリの内容をアップロード
gsutil -m rsync -r -d out/ gs://$BUCKET_NAME
```

### 3. アクセス

以下のいずれかの URL でアクセスできます:

- `https://storage.googleapis.com/$BUCKET_NAME/index.html`
- カスタムドメインを設定した場合は、そのドメインの URL

### カスタムドメイン（オプション）

Cloud Storage を HTTPS のカスタムドメインで公開するには、Cloud Load Balancing を使用します:

1. ロードバランサーを作成し、バックエンドバケットとして GCS バケットを指定
2. DNS で A レコードをロードバランサーの IP に設定
3. マネージド SSL 証明書を設定

詳細は [Google Cloud ドキュメント](https://cloud.google.com/storage/docs/hosting-static-website) を参照してください。

## Firebase Hosting（代替デプロイ方法）

Firebase Hosting を使うとより簡単にデプロイできます:

```bash
# Firebase CLI をインストール
npm install -g firebase-tools

# Firebase にログイン
firebase login

# プロジェクトを初期化（Hosting を選択、public ディレクトリに "out" を指定）
firebase init hosting

# ビルド＆デプロイ
npm run build
firebase deploy --only hosting
```

## プロジェクト構成

```
src/
├── app/                  # Next.js App Router ページ
│   ├── layout.tsx        # 共通レイアウト
│   ├── page.tsx          # ホームページ
│   ├── practice/         # 仕訳練習ページ
│   ├── dictionary/       # 勘定科目辞書ページ
│   └── analytics/        # 学習分析ページ
├── components/           # React コンポーネント
│   ├── AccountSelector.tsx  # 勘定科目選択（ドロップダウン＋検索）
│   ├── JournalEntryForm.tsx # 仕訳入力フォーム
│   ├── Navigation.tsx       # ナビゲーションバー
│   ├── ResultDisplay.tsx    # 解答結果・解説表示
│   └── TAccount.tsx         # T字勘定の可視化
├── data/                 # 問題・勘定科目データ
│   ├── accounts.ts       # 勘定科目マスタ
│   └── questions.ts      # 仕訳問題データ
├── hooks/                # カスタムフック
│   ├── useAnalytics.ts   # 学習分析ロジック
│   └── useLocalStorage.ts # localStorage 永続化
└── types/                # TypeScript 型定義
    └── index.ts
```

## ライセンス

MIT
