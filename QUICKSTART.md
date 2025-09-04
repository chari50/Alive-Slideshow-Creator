# 🚀 クイックスタートガイド

## 📦 インストール

```bash
# 必要なパッケージをインストール
npm install

# または個別にインストール
npm install pptxgenjs canvas dotenv node-fetch
```

## ⚡ 即座に試す（APIキー不要）

### 1. 基本版（テキストのみ）
```bash
npm run basic
# または
node generate_slides_from_json.js
```

### 2. 技術図付き版
```bash
npm run diagrams
# または
node demo_with_diagrams.js
```

## 🎯 インタラクティブ版（推奨）

### 1. 実行
```bash
npm start
# または
node interactive_slide_generator.js
```

### 2. 使用方法
1. **APIキー確認**: 設定状況が表示されます
2. **開始位置選択**: 途中から再開可能
3. **画像オプション選択**: 各スライドで選択肢が表示
4. **コスト確認**: API使用前に料金が表示
5. **ユーザー確認**: 各操作で確認を求められます

## 🔑 APIキーの設定（オプション）

### .envファイルを作成
```env
# OpenAI API（DALL-E 3用）- 有料
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxx

# Unsplash API（ストック写真用）- 無料
UNSPLASH_ACCESS_KEY=xxxxxxxxxxxxxxxxxxxxxxxxx
```

詳細は [API_SETUP_GUIDE.md](API_SETUP_GUIDE.md) を参照

## 📊 生成される内容

### 50個の電気技術教育コンテンツ
- **基礎理論**: オームの法則、電磁誘導など
- **実用技術**: 太陽光発電、スマートグリッドなど  
- **安全知識**: 感電防止、ブレーカーの役割など
- **キャリア**: 技術者への道筋、資格取得など

### 自動生成される画像
1. **技術図表**（無料）
   - オームの法則の三角形
   - 回路図
   - 発電システム図

2. **AI生成イラスト**（有料 - $0.04/枚）
   - カスタムイラスト
   - 教育的なビジュアル

3. **ストック写真**（無料制限内）
   - 高品質な写真
   - 技術関連画像

## 🎨 カスタマイズ

### 新しいコンテンツの追加
`content_ideas.json` を編集：

```json
{
  "id": "new_topic",
  "title": "新しいトピック",
  "slides": [
    {
      "header": "スライドタイトル",
      "body": "本文内容",
      "notes": "画像の説明（自動生成に使用）"
    }
  ],
  "narration": "ナレーション用テキスト"
}
```

## 💡 使用例

### 教育機関
```bash
# 授業用スライドを一括生成
node interactive_slide_generator.js content_ideas.json classroom_slides
```

### 企業研修
```bash
# 研修資料を生成
node interactive_slide_generator.js training_content.json training_slides
```

## 🔧 トラブルシューティング

### よくある問題

**Node.jsのバージョンエラー**
```bash
node --version  # v18以上が必要
```

**パッケージのインストールエラー**
```bash
npm cache clean --force
npm install
```

**画像が表示されない**
- APIキーの設定を確認
- ネットワーク接続を確認

**メモリエラー**
```bash
node --max-old-space-size=4096 interactive_slide_generator.js
```

## 📈 パフォーマンス

### 処理時間の目安
- **基本版**: 50ファイル → 30秒
- **技術図付き**: 50ファイル → 2分
- **API統合版**: 1ファイル → 10-30秒（API呼び出し含む）

### 推奨設定
- **バッチ処理**: 10-20ファイルずつ
- **API制限**: 月$10-20の上限設定
- **保存先**: SSDドライブ推奨

## 🎯 次のステップ

1. **基本版で動作確認**
2. **技術図版で品質確認**  
3. **APIキー設定**
4. **インタラクティブ版で本格運用**
5. **カスタムコンテンツ追加**

---

**🚀 準備完了！素晴らしい教育コンテンツを作成しましょう！**