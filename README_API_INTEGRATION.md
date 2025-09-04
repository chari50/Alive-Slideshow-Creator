# PowerPoint自動生成システム（API統合版）

このシステムは、JSONファイルから自動的にPowerPointプレゼンテーションを生成し、AI生成画像や技術図表を自動挿入する高度なツールです。

## 🚀 機能

### 基本機能
- JSONデータからPowerPointファイルを自動生成
- 50個の電気技術者向け教育コンテンツを含む

### 拡張機能（API統合版）
- **DALL-E 3 API**: カスタムイラストの自動生成
- **Unsplash API**: 高品質ストック写真の自動検索・挿入
- **Canvas技術図**: オームの法則、回路図、発電システムなどの技術図を自動生成

## 📁 ファイル構成

```
├── content_ideas.json              # 50個のコンテンツデータ
├── generate_slides_from_json.js    # 基本版（テキストのみ）
├── generate_slides_with_images.js  # API統合版（画像付き）
├── demo_with_diagrams.js          # デモ版（技術図のみ）
├── .env.example                    # 環境変数テンプレート
├── output/                         # 基本版出力フォルダ
├── output_with_diagrams_fixed/     # 技術図付き出力フォルダ
└── README_API_INTEGRATION.md       # このファイル
```

## 🛠️ セットアップ手順

### 1. 基本環境の準備

```bash
# Node.jsのインストール（Windows）
winget install OpenJS.NodeJS

# 必要なパッケージのインストール
npm install pptxgenjs canvas dotenv node-fetch
```

### 2. API キーの設定（オプション）

`.env`ファイルを作成し、以下のAPIキーを設定：

```env
# OpenAI API（DALL-E 3用）
OPENAI_API_KEY=sk-your-openai-api-key-here

# Unsplash API（ストック写真用）
UNSPLASH_ACCESS_KEY=your-unsplash-access-key-here
```

#### APIキーの取得方法

**OpenAI API キー:**
1. [OpenAI Platform](https://platform.openai.com/api-keys)にアクセス
2. アカウント作成・ログイン
3. 「Create new secret key」でAPIキーを生成
4. 使用量に応じて課金（画像生成: $0.040/枚）

**Unsplash API キー:**
1. [Unsplash Developers](https://unsplash.com/developers)にアクセス
2. アプリケーションを登録
3. Access Keyを取得（無料プランあり）

## 🎯 実行方法

### 基本版（テキストのみ）
```bash
node generate_slides_from_json.js content_ideas.json output
```

### 技術図付き版（APIキー不要）
```bash
node demo_with_diagrams.js content_ideas.json output_with_diagrams
```

### 完全版（API統合）
```bash
node generate_slides_with_images.js content_ideas.json output_with_images
```

## 🎨 生成される画像の種類

### 1. AI生成イラスト（DALL-E 3）
- 鳥が電線に止まっているイラスト
- 電気技術者の作業風景
- 発電所や設備のイメージ
- 教育的なビジュアル

### 2. ストック写真（Unsplash）
- 太陽光パネル
- 風力発電機
- 電気設備
- 技術者の写真

### 3. 技術図表（Canvas生成）
- **オームの法則の三角形**: V=I×R の関係を視覚化
- **鳥と電線の図**: 電位差の概念を説明
- **基本回路図**: 電源と負荷の関係
- **発電システム図**: 太陽光から家庭への電力供給
- **電池の構造図**: リチウムイオン電池の仕組み
- **分電盤の図**: ブレーカーの配置と役割

## 📊 コンテンツ例

生成される50個のコンテンツには以下が含まれます：

### 基礎理論
- なぜ鳥は感電しないの？
- オームの法則を一瞬で覚えるコツ
- 電磁誘導の仕組み

### 実用技術
- スマホの急速充電の仕組み
- 太陽光発電の基礎
- スマートグリッドとは？

### キャリア・学習
- 電気技術者へのロードマップ
- 試験対策のコツ
- 業界への入り方

## 🔧 カスタマイズ

### 新しいコンテンツの追加

`content_ideas.json`に以下の形式で追加：

```json
{
  "id": "new_idea",
  "title": "新しいトピック",
  "slides": [
    {
      "header": "スライドタイトル",
      "body": "スライド本文",
      "notes": "図やイラストの説明（画像生成に使用）"
    }
  ],
  "narration": "ナレーション用テキスト"
}
```

### 技術図のカスタマイズ

`demo_with_diagrams.js`の描画関数を編集：
- `drawOhmsLawTriangle()`: オームの法則
- `drawBirdOnWire()`: 鳥と電線
- `drawBasicCircuit()`: 基本回路
- `drawPowerGeneration()`: 発電システム

## 💡 活用例

### 教育機関
- 電気工学の授業資料
- 実習前の予習教材
- 試験対策資料

### 企業研修
- 新人技術者向け研修
- 安全教育資料
- 技術説明会資料

### 個人学習
- 資格試験対策
- 技術理解の深化
- プレゼンテーション練習

## 🚨 注意事項

### API使用時の注意
- OpenAI API: 使用量に応じて課金されます
- Unsplash API: 利用規約を確認してください
- レート制限: 大量生成時は適切な間隔を設けてください

### 著作権・ライセンス
- 生成された画像の商用利用は各APIの規約に従ってください
- Unsplash画像は基本的に商用利用可能ですが、確認が必要です

## 🔄 今後の拡張予定

- **動画生成**: スライドから動画への自動変換
- **音声合成**: ナレーションの自動生成
- **多言語対応**: 英語・中国語版の自動生成
- **インタラクティブ要素**: クイズやアニメーションの追加

## 🆘 トラブルシューティング

### よくある問題

**画像が表示されない**
- APIキーが正しく設定されているか確認
- ネットワーク接続を確認
- API使用制限に達していないか確認

**生成に時間がかかる**
- API呼び出しには時間がかかります（1枚あたり数秒）
- 50個のコンテンツ生成には10-15分程度必要

**エラーが発生する**
- Node.jsのバージョンを確認（推奨: v18以上）
- 必要なパッケージがインストールされているか確認

## 📞 サポート

技術的な質問や改善提案がありましたら、プロジェクトのIssueまでお気軽にお寄せください。

---

**このシステムで、効率的で魅力的な電気技術教育コンテンツを作成し、未来の技術者育成に貢献しましょう！**