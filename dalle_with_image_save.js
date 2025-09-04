require('dotenv').config();
const fs = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');
const { createCanvas } = require('canvas');
const readline = require('readline');

/*
 * dalle_with_image_save.js
 *
 * GPT-Image-1専用システム + 画像個別保存機能
 * - PowerPointに埋め込み + 個別画像ファイルとして保存
 * - 画像管理が簡単
 */

const CONFIG = {
  COLORS: {
    background: 'F7F9FB',
    primary: '003366',
    secondary: '444444',
    accent: '007ACC',
  },
  FONT: {
    face: 'Arial',
    titleSize: 28,
    bodySize: 14,
    ctaSize: 20,
  },
  API_COSTS: {
    GPT_IMAGE_AUTO: 0.040,  // USD per auto quality image (estimated)
  }
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askUser(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.toLowerCase().trim());
    });
  });
}

// Generate prompts for DALL-E 3 - using notes content directly
async function generateDALLEPrompt(originalNotes, title) {
  // Return the notes content as-is, without any enhancement or translation
  return originalNotes;
}

// Generate technical diagrams
function generateTechnicalDiagram(description, title, width = 1600, height = 900) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Background with gradient
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, '#F7F9FB');
  gradient.addColorStop(1, '#E8F4F8');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Border
  ctx.strokeStyle = '#D1D5DB';
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, width - 40, height - 40);

  // Title
  ctx.font = 'bold 48px "Arial", sans-serif';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(title.substring(0, 25), width / 2, 80);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // Generate specific diagrams
  if (description.includes('三角形') || description.includes('オーム')) {
    drawOhmsLawTriangle(ctx, width, height);
  } else if (description.includes('電線') || description.includes('鳥')) {
    drawBirdOnWire(ctx, width, height);
  } else {
    drawGenericDiagram(ctx, width, height, description);
  }

  return canvas.toBuffer('image/png');
}

function drawOhmsLawTriangle(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2 + 50;
  const size = 200;

  const gradient = ctx.createLinearGradient(centerX - size, centerY - size, centerX + size, centerY + size);
  gradient.addColorStop(0, 'rgba(0, 51, 102, 0.1)');
  gradient.addColorStop(1, 'rgba(0, 122, 204, 0.1)');

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(centerX, centerY - size);
  ctx.lineTo(centerX - size, centerY + size);
  ctx.lineTo(centerX + size, centerY + size);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#003366';
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.font = 'bold 64px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';

  ctx.fillText('V', centerX, centerY - size + 80);
  ctx.fillText('I', centerX - size + 60, centerY + size - 30);
  ctx.fillText('R', centerX + size - 60, centerY + size - 30);

  ctx.font = '32px Arial';
  ctx.fillStyle = '#444444';
  const formulaY = centerY + size + 80;
  ctx.fillText('V = I × R', centerX, formulaY);
  ctx.fillText('I = V ÷ R', centerX, formulaY + 50);
  ctx.fillText('R = V ÷ I', centerX, formulaY + 100);
}

function drawBirdOnWire(ctx, width, height) {
  const centerX = width / 2;
  const wireY = height / 2;

  ctx.strokeStyle = '#2D3748';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(100, wireY);
  ctx.lineTo(width - 100, wireY);
  ctx.stroke();

  ctx.fillStyle = '#2D3748';
  ctx.beginPath();
  ctx.ellipse(centerX, wireY - 40, 60, 30, 0, 0, 2 * Math.PI);
  ctx.fill();

  ctx.font = '36px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('同じ電位', centerX, wireY - 120);
  ctx.fillText('電位差なし → 電流なし', centerX, wireY + 180);
}

function drawGenericDiagram(ctx, width, height, description) {
  const centerX = width / 2;
  const centerY = height / 2;

  ctx.strokeStyle = '#003366';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.rect(centerX - 120, centerY - 60, 100, 120);
  ctx.stroke();

  ctx.font = '32px Arial';
  ctx.fillStyle = '#444444';
  ctx.textAlign = 'center';
  ctx.fillText('技術図解', centerX, centerY + 150);
}

// DALL-E 3 image generation with file saving
async function generateImageWithDALLE(prompt, title, estimatedCost, imageDir, fileName) {
  console.log(`\n🎨 GPT-Image-1 画像生成`);
  console.log(`タイトル: ${title}`);
  console.log(`プロンプト: ${prompt}`);
  console.log(`コスト: $${estimatedCost.toFixed(3)} USD`);

  const confirm = await askUser('この画像を生成しますか？ (y/n): ');
  if (confirm !== 'y' && confirm !== 'yes') {
    console.log('⏭️  スキップしました');
    return null;
  }

  if (!process.env.OPENAI_API_KEY) {
    console.log('❌ OpenAI API キーが設定されていません');
    return null;
  }

  try {
    console.log('🔄 画像を生成中...');
    const fetch = (await import('node-fetch')).default;
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-image-1',
        prompt: prompt,
        n: 1,
        size: '1536x1024',  // 横長（有効値: 1024x1024, 1024x1536, 1536x1024, auto）
        quality: 'auto'
      }),
    });

    // --- 重要：JSON以外を検知して内容をログ ---
    const ct = (response.headers.get('content-type') || '').toLowerCase();
    console.log('HTTP', response.status, response.statusText);
    console.log('CT  ', response.headers.get('content-type'));

    if (!response.ok) {
      const text = await response.text().catch(() => '(body read error)');
      console.error('❌ APIエラー');
      console.error('   status:', response.status, response.statusText);
      console.error('   content-type:', ct);
      console.error('   body (first 500 chars):', text.slice(0, 500));

      // JSONエラーの場合は詳細を表示
      if (ct.includes('application/json')) {
        try {
          const errorData = JSON.parse(text);
          if (errorData.error) {
            console.error('🚨 OpenAI APIエラー詳細:', errorData.error.message);
            if (errorData.error.param) {
              console.error('   パラメータ:', errorData.error.param);
            }
            if (errorData.error.code) {
              console.error('   エラーコード:', errorData.error.code);
            }
          }
        } catch (parseError) {
          console.error('   JSONパースエラー:', parseError.message);
        }
      }
      
      // HTMLが返ってきた場合の詳細分析
      if (text.toLowerCase().includes('<html') || text.toLowerCase().includes('<!doctype')) {
        console.error('🚨 HTMLページが返されました - プロキシ/認証/リダイレクトの可能性');
        if (text.toLowerCase().includes('login') || text.toLowerCase().includes('sign in')) {
          console.error('   → 認証ページの可能性');
        }
        if (text.toLowerCase().includes('proxy') || text.toLowerCase().includes('firewall')) {
          console.error('   → プロキシ/ファイアウォールページの可能性');
        }
      }
      return null;
    }

    const data = await response.json();

    // OpenAI の標準エラー形式にも対応
    if (data.error) {
      console.error('❌ OpenAI APIエラー:', data.error.message || data.error);
      return null;
    }

    if (!data.data || !data.data[0]) {
      console.error('❌ data.data[0] が空です:', JSON.stringify(data).slice(0, 500));
      return null;
    }

    // Display usage and cost information if available
    if (data.usage) {
      console.log(`💰 実際のコスト情報:`);
      if (data.usage.total_tokens) {
        console.log(`   トークン使用量: ${data.usage.total_tokens}`);
      }
      if (data.usage.cost) {
        console.log(`   実際のコスト: $${data.usage.cost.toFixed(4)} USD`);
      }
    }

    // gpt-image-1 は b64_json を返す
    const b64 = data.data[0].b64_json;
    if (!b64) {
      console.error('❌ b64_json が見つかりません（url は通常返りません）:', data.data[0]);
      return null;
    }

    console.log('✅ 画像生成完了（b64_json 取得）');
    const imageBuffer = Buffer.from(b64, 'base64');

    // Save image as individual file
    const imagePath = path.join(imageDir, `${fileName}.png`);
    fs.writeFileSync(imagePath, imageBuffer);
    console.log(`💾 画像保存: ${imagePath}`);

    return imageBuffer;
  } catch (error) {
    console.log('❌ API呼び出しエラー:', error.message);
    console.log('エラー詳細:', error);
    return null;
  }
}

async function downloadImage(url) {
  console.log('📥 画像ダウンロード開始:', url);

  return new Promise((resolve, reject) => {
    const https = require('https');
    const http = require('http');
    const chunks = [];

    // URLに基づいてhttpsまたはhttpを選択
    const client = url.startsWith('https:') ? https : http;

    const options = {
      timeout: 30000, // 30秒タイムアウト
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    };

    const request = client.get(url, options, (response) => {
      console.log('📡 レスポンスステータス:', response.statusCode);

      if (response.statusCode === 302 || response.statusCode === 301) {
        // リダイレクトの場合
        console.log('🔄 リダイレクト先:', response.headers.location);
        return downloadImage(response.headers.location).then(resolve).catch(reject);
      }

      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode}: ${response.statusCode}`));
        return;
      }

      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => {
        const buffer = Buffer.concat(chunks);
        console.log('✅ 画像ダウンロード完了:', buffer.length, 'bytes');
        resolve(buffer);
      });
    });

    request.on('error', (error) => {
      console.log('❌ リクエストエラー:', error.message);
      reject(error);
    });

    request.on('timeout', () => {
      request.destroy();
      reject(new Error('ダウンロードタイムアウト'));
    });
  });
}

async function getImageForSlide(slideData, slideIndex, title, imageDir, itemId) {
  const notes = slideData.notes || '';

  if (!notes) {
    return null;
  }

  console.log(`\n📋 スライド ${slideIndex + 1}: ${slideData.header}`);
  console.log(`画像要求: ${notes}`);

  const options = [];

  // Technical diagram option
  if (notes.includes('図') || notes.includes('模式図') || notes.includes('三角形')) {
    options.push({
      type: 'diagram',
      description: '技術図表を自動生成 (無料)',
      cost: 0
    });
  }

  // GPT-Image-1 option
  const prompt = await generateDALLEPrompt(notes, title);
  options.push({
    type: 'dalle',
    description: 'GPT-Image-1でAI画像生成',
    cost: CONFIG.API_COSTS.GPT_IMAGE_AUTO,
    prompt: prompt
  });

  if (options.length === 0) {
    console.log('⏭️  画像生成オプションがありません');
    return null;
  }

  console.log('\n選択可能なオプション:');
  options.forEach((option, index) => {
    console.log(`${index + 1}. ${option.description} - $${option.cost.toFixed(3)}`);
  });
  console.log('0. スキップ');

  const choice = await askUser('選択してください (0-' + options.length + '): ');
  const choiceNum = parseInt(choice);

  if (choiceNum === 0 || choiceNum > options.length) {
    console.log('⏭️  スキップしました');
    return null;
  }

  const selectedOption = options[choiceNum - 1];
  const fileName = `${itemId}_slide${slideIndex + 1}`;

  switch (selectedOption.type) {
    case 'diagram':
      console.log('🔧 技術図表を生成中...');
      const diagramBuffer = generateTechnicalDiagram(notes, title);
      // Save diagram as individual file
      const diagramPath = path.join(imageDir, `${fileName}_diagram.png`);
      fs.writeFileSync(diagramPath, diagramBuffer);
      console.log(`💾 技術図表保存: ${diagramPath}`);
      return diagramBuffer;

    case 'dalle':
      return await generateImageWithDALLE(selectedOption.prompt, title, selectedOption.cost, imageDir, `${fileName}_dalle`);

    default:
      return null;
  }
}

async function createPresentationWithImageSave(item, outputDir, imageDir) {
  const pptx = new pptxgen();
  pptx.defineLayout({ name: '16x9', width: 10, height: 5.625 });
  pptx.layout = '16x9';

  console.log(`\n🎯 処理中: ${item.title}`);
  console.log(`スライド数: ${item.slides.length}`);

  for (let idx = 0; idx < item.slides.length; idx++) {
    const slideDef = item.slides[idx];
    const slide = pptx.addSlide();
    slide.background = { fill: CONFIG.COLORS.background };

    // Add header
    slide.addText(slideDef.header || '', {
      x: 0.5,
      y: 0.4,
      w: 9,
      h: 0.8,
      fontSize: CONFIG.FONT.titleSize,
      color: CONFIG.COLORS.primary,
      bold: true,
      fontFace: CONFIG.FONT.face,
      align: 'left',
    });

    // Generate and save image
    const imageBuffer = await getImageForSlide(slideDef, idx, item.title, imageDir, item.id);
    if (imageBuffer) {
      try {
        slide.addImage({
          data: `data:image/png;base64,${imageBuffer.toString('base64')}`,
          x: 5.5,
          y: 1.2,
          w: 4,
          h: 2.5,
        });
      } catch (error) {
        console.error(`❌ スライド ${idx + 1} への画像追加に失敗:`, error.message);
      }
    }

    // Add body text
    const hasImage = imageBuffer !== null;

    if (idx !== item.slides.length - 1) {
      slide.addText(
        (slideDef.body || '').split('\n').map((line) => ({
          text: line + '\n',
          options: {
            fontSize: CONFIG.FONT.bodySize,
            color: CONFIG.COLORS.secondary,
            fontFace: CONFIG.FONT.face,
          },
        })),
        {
          x: 0.5,
          y: 1.6,
          w: hasImage ? 4.5 : 8.5,
          h: 3.5,
          wrap: true,
        }
      );
    } else {
      slide.addText(slideDef.body || '', {
        x: 0.5,
        y: 2.5,
        w: 9,
        h: 2.0,
        fontSize: CONFIG.FONT.ctaSize,
        color: CONFIG.COLORS.primary,
        bold: true,
        align: 'center',
        valign: 'middle',
        wrap: true,
      });
    }
  }

  const fileName = `${item.id || item.title}_dalle.pptx`;
  const filePath = path.join(outputDir, fileName);
  await pptx.writeFile({ fileName: filePath });
  return filePath;
}

async function main() {
  console.log('🎨 GPT-Image-1専用システム（画像保存機能付き）');
  console.log('==========================================');

  console.log('\n🔑 API設定状況:');
  console.log(`OpenAI API: ${process.env.OPENAI_API_KEY ? '✅ 設定済み' : '❌ 未設定'}`);

  if (!process.env.OPENAI_API_KEY) {
    console.log('\n⚠️  OpenAI APIキーが設定されていません。');
    console.log('技術図表のみ生成可能です。');
  }

  const inputJson = process.argv[2] || path.join(__dirname, 'content_ideas.json');
  const outputDir = process.argv[3] || path.join(__dirname, 'output_dalle_with_images');
  const imageDir = path.join(outputDir, 'images');

  // Create directories
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }
  if (!fs.existsSync(imageDir)) {
    fs.mkdirSync(imageDir);
  }

  const data = JSON.parse(fs.readFileSync(inputJson, 'utf8'));

  console.log(`\n📊 ${data.length}個のプレゼンテーションを処理します`);
  console.log(`📁 PowerPoint保存先: ${outputDir}`);
  console.log(`🖼️  画像保存先: ${imageDir}`);

  const startFrom = await askUser('開始位置を指定してください (1-' + data.length + ', Enterで1から): ');
  const startIndex = startFrom ? Math.max(0, parseInt(startFrom) - 1) : 0;

  for (let i = startIndex; i < data.length; i++) {
    const item = data[i];
    try {
      console.log(`\n📈 進捗: ${i + 1}/${data.length}`);
      await createPresentationWithImageSave(item, outputDir, imageDir);
      console.log(`✅ 完了: ${item.title}`);

      const continueChoice = await askUser('次のプレゼンテーションに進みますか？ (y/n/q=終了): ');
      if (continueChoice === 'q' || continueChoice === 'quit') {
        console.log('🛑 ユーザーによって中断されました');
        break;
      } else if (continueChoice !== 'y' && continueChoice !== 'yes') {
        console.log('⏸️  一時停止');
        break;
      }
    } catch (error) {
      console.error(`❌ エラー: ${item.title} - ${error.message}`);
      const continueOnError = await askUser('エラーが発生しました。続行しますか？ (y/n): ');
      if (continueOnError !== 'y' && continueOnError !== 'yes') {
        break;
      }
    }
  }

  console.log(`\n🎉 処理完了！`);
  console.log(`📁 PowerPointファイル: ${outputDir}`);
  console.log(`🖼️  個別画像ファイル: ${imageDir}`);

  rl.close();
}

if (require.main === module) {
  main().catch((err) => {
    console.error('❌ システムエラー:', err);
    rl.close();
    process.exit(1);
  });
}