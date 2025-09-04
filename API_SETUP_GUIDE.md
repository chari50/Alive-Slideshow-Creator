# 🔑 API設定ガイド

このガイドでは、DALL-E 3とUnsplash APIの設定方法と料金について詳しく説明します。

## 📋 目次
1. [APIキーの設定場所](#apiキーの設定場所)
2. [OpenAI API (DALL-E 3) の設定](#openai-api-dall-e-3-の設定)
3. [Unsplash API の設定](#unsplash-api-の設定)
4. [料金体系](#料金体系)
5. [使用量の確認方法](#使用量の確認方法)

## 🗂️ APIキーの設定場所

### 方法1: .envファイル（推奨）

プロジェクトのルートディレクトリに `.env` ファイルを作成：

```env
# OpenAI API キー（DALL-E 3用）
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Unsplash API キー（ストック写真用）
UNSPLASH_ACCESS_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 方法2: 環境変数

**Windows (PowerShell):**
```powershell
$env:OPENAI_API_KEY="sk-proj-xxxxxxxxx"
$env:UNSPLASH_ACCESS_KEY="xxxxxxxxx"
```

**Windows (コマンドプロンプト):**
```cmd
set OPENAI_API_KEY=sk-proj-xxxxxxxxx
set UNSPLASH_ACCESS_KEY=xxxxxxxxx
```

## 🤖 OpenAI API (DALL-E 3) の設定

### 1. アカウント作成・ログイン
1. [OpenAI Platform](https://platform.openai.com/) にアクセス
2. 「Sign up」でアカウント作成（既存の場合は「Log in」）
3. 電話番号認証が必要

### 2. 支払い方法の設定
1. [Billing](https://platform.openai.com/account/billing/overview) ページへ
2. 「Add payment method」でクレジットカードを登録
3. 最低$5の前払いが必要

### 3. APIキーの生成
1. [API Keys](https://platform.openai.com/api-keys) ページへ
2. 「Create new secret key」をクリック
3. 名前を入力（例：「Slide Generator」）
4. 生成されたキーをコピー（`sk-proj-` で始まる文字列）

⚠️ **重要**: APIキーは一度しか表示されません。必ず安全な場所に保存してください。

### 4. 使用制限の設定（推奨）
1. [Usage limits](https://platform.openai.com/account/limits) で月額上限を設定
2. 推奨設定：$10-20/月（画像生成250-500枚相当）

## 📸 Unsplash API の設定

### 1. アカウント作成
1. [Unsplash](https://unsplash.com/) でアカウント作成
2. [Unsplash Developers](https://unsplash.com/developers) にアクセス

### 2. アプリケーションの登録
1. 「Register as a developer」をクリック
2. 開発者として登録（利用規約に同意）
3. 「New Application」をクリック

### 3. アプリケーション情報の入力
```
Application name: PowerPoint Slide Generator
Description: Automatic slide generation with stock photos
```

### 4. APIキーの取得
- 登録完了後、「Access Key」が表示されます
- この文字列をコピーして `.env` ファイルに設定

## 💰 料金体系

### OpenAI API (DALL-E 3)

| 解像度 | 品質 | 料金/枚 |
|--------|------|---------|
| 1024×1024 | Standard | $0.040 |
| 1024×1792, 1792×1024 | Standard | $0.080 |
| 1024×1024 | HD | $0.080 |
| 1024×1792, 1792×1024 | HD | $0.120 |

**使用例:**
- 50枚の画像生成（Standard品質）: $2.00-4.00
- 月100枚の画像生成: $4.00-8.00

### Unsplash API

| プラン | 料金 | リクエスト数/時間 |
|--------|------|-------------------|
| Demo | 無料 | 50 |
| Production | 無料 | 5,000 |

**制限事項:**
- Demo: 開発・テスト用途のみ
- Production: 商用利用可能（申請が必要）

## 📊 使用量の確認方法

### OpenAI API
1. [Usage](https://platform.openai.com/account/usage) ページで確認
2. 日別・月別の使用量とコストを表示
3. アラート設定で上限に近づいたら通知

### Unsplash API
1. [Applications](https://unsplash.com/oauth/applications) ページで確認
2. 各アプリケーションの使用状況を表示
3. レート制限の残り回数も確認可能

## 🛡️ セキュリティのベストプラクティス

### APIキーの管理
- ✅ `.env` ファイルを使用
- ✅ `.gitignore` に `.env` を追加
- ✅ 定期的にキーをローテーション
- ❌ コードに直接埋め込まない
- ❌ 公開リポジトリにコミットしない

### 使用量の監視
- 月額上限を設定
- 定期的に使用量をチェック
- 異常な使用量があれば即座にキーを無効化

## 🔧 トラブルシューティング

### よくあるエラー

**「Invalid API key」**
- APIキーが正しく設定されているか確認
- キーの前後にスペースがないか確認
- 環境変数が正しく読み込まれているか確認

**「Rate limit exceeded」**
- Unsplash: 1時間待つか、リクエスト頻度を下げる
- OpenAI: 支払い方法を確認、使用制限を確認

**「Insufficient quota」**
- OpenAI: アカウントに残高を追加
- 使用制限に達していないか確認

### デバッグ方法

環境変数の確認：
```javascript
console.log('OpenAI API Key:', process.env.OPENAI_API_KEY ? '設定済み' : '未設定');
console.log('Unsplash API Key:', process.env.UNSPLASH_ACCESS_KEY ? '設定済み' : '未設定');
```

## 📞 サポート

### OpenAI
- [Help Center](https://help.openai.com/)
- [Community Forum](https://community.openai.com/)

### Unsplash
- [Help Center](https://help.unsplash.com/)
- [API Documentation](https://unsplash.com/documentation)

---

**🎯 設定完了後は `interactive_slide_generator.js` を実行して、安全にAPI機能をお試しください！**