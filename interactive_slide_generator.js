require('dotenv').config();
const fs = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');
const { createCanvas } = require('canvas');
const readline = require('readline');

/*
 * interactive_slide_generator.js
 *
 * Interactive PowerPoint generator with user confirmation for API calls
 * Features:
 * - User confirmation for each API call
 * - Cost estimation
 * - Automatic prompt generation for DALL-E 3
 * - Safe API usage with error handling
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
    UNSPLASH_FREE: 0,       // Free tier: 50 requests/hour
  }
};

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Utility function to ask user questions
function askUser(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.toLowerCase().trim());
    });
  });
}

// Generate optimized prompts for DALL-E 3
async function generateDALLEPrompt(originalNotes, title) {
  // Return the notes content as-is, without any enhancement or translation
  return originalNotes;
}

// Generate technical diagrams with improved rendering
function generateTechnicalDiagram(description, title, width = 1600, height = 900) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Set high-quality rendering
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Background with gradient
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, '#F7F9FB');
  gradient.addColorStop(1, '#E8F4F8');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Clean border
  ctx.strokeStyle = '#D1D5DB';
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, width - 40, height - 40);

  // Title with better typography
  ctx.font = 'bold 48px "Arial", sans-serif';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  // Add text shadow for better readability
  ctx.shadowColor = 'rgba(0,0,0,0.1)';
  ctx.shadowBlur = 2;
  ctx.shadowOffsetX = 1;
  ctx.shadowOffsetY = 1;

  ctx.fillText(title.substring(0, 25), width / 2, 80);

  // Reset shadow
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;

  // Reset text alignment
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // Generate diagram based on content with improved graphics
  if (description.includes('三角形') || description.includes('オーム')) {
    drawImprovedOhmsLawTriangle(ctx, width, height);
  } else if (description.includes('電線') || description.includes('鳥')) {
    drawImprovedBirdOnWire(ctx, width, height);
  } else if (description.includes('回路') || description.includes('配線')) {
    drawImprovedBasicCircuit(ctx, width, height);
  } else if (description.includes('発電') || description.includes('太陽光')) {
    drawImprovedPowerGeneration(ctx, width, height);
  } else if (description.includes('電池') || description.includes('充電')) {
    drawImprovedBatteryDiagram(ctx, width, height);
  } else if (description.includes('ブレーカー') || description.includes('分電盤')) {
    drawImprovedBreakerPanel(ctx, width, height);
  } else {
    drawImprovedGenericDiagram(ctx, width, height, description);
  }

  return canvas.toBuffer('image/png');
}

function drawImprovedOhmsLawTriangle(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2 + 50;
  const size = 200;

  // Draw triangle with gradient fill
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

  // Draw triangle outline
  ctx.strokeStyle = '#003366';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Add labels with better typography
  ctx.font = 'bold 64px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';

  ctx.fillText('V', centerX, centerY - size + 80);
  ctx.fillText('I', centerX - size + 60, centerY + size - 30);
  ctx.fillText('R', centerX + size - 60, centerY + size - 30);

  // Add formulas with better spacing
  ctx.font = '32px Arial';
  ctx.fillStyle = '#444444';
  const formulaY = centerY + size + 80;
  ctx.fillText('V = I × R', centerX, formulaY);
  ctx.fillText('I = V ÷ R', centerX, formulaY + 50);
  ctx.fillText('R = V ÷ I', centerX, formulaY + 100);
}

function drawImprovedBirdOnWire(ctx, width, height) {
  const centerX = width / 2;
  const wireY = height / 2;

  // Draw power lines with better styling
  ctx.strokeStyle = '#2D3748';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(100, wireY);
  ctx.lineTo(width - 100, wireY);
  ctx.stroke();

  // Draw power poles
  ctx.strokeStyle = '#8B4513';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(200, wireY);
  ctx.lineTo(200, wireY + 120);
  ctx.moveTo(width - 200, wireY);
  ctx.lineTo(width - 200, wireY + 120);
  ctx.stroke();

  // Draw bird with better detail
  ctx.fillStyle = '#2D3748';
  ctx.beginPath();
  ctx.ellipse(centerX, wireY - 40, 60, 30, 0, 0, 2 * Math.PI);
  ctx.fill();

  // Bird legs
  ctx.strokeStyle = '#FF6600';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(centerX - 25, wireY - 10);
  ctx.lineTo(centerX - 25, wireY);
  ctx.moveTo(centerX + 25, wireY - 10);
  ctx.lineTo(centerX + 25, wireY);
  ctx.stroke();

  // Labels with better positioning
  ctx.font = '36px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('同じ電位', centerX, wireY - 120);
  ctx.fillText('電位差なし → 電流なし', centerX, wireY + 180);
}

function drawImprovedBasicCircuit(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = 150;

  // Draw circuit outline
  ctx.strokeStyle = '#003366';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.rect(centerX - radius, centerY - radius, radius * 2, radius * 2);
  ctx.stroke();

  // Draw battery symbol
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(centerX - radius - 40, centerY - 40);
  ctx.lineTo(centerX - radius - 40, centerY + 40);
  ctx.moveTo(centerX - radius - 60, centerY - 20);
  ctx.lineTo(centerX - radius - 60, centerY + 20);
  ctx.stroke();

  // Draw resistor
  ctx.beginPath();
  ctx.rect(centerX + radius / 2, centerY - 20, 80, 40);
  ctx.stroke();

  // Labels
  ctx.font = '32px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('電源', centerX - radius - 50, centerY + 100);
  ctx.fillText('負荷', centerX + radius, centerY + 100);
}

function drawImprovedPowerGeneration(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;

  // Draw solar panel
  ctx.fillStyle = '#1E3A8A';
  ctx.fillRect(centerX - 150, centerY - 80, 120, 80);

  // Panel grid
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(centerX - 150 + i * 20, centerY - 80);
    ctx.lineTo(centerX - 150 + i * 20, centerY);
    ctx.stroke();
  }
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(centerX - 150, centerY - 80 + i * 20);
    ctx.lineTo(centerX - 30, centerY - 80 + i * 20);
    ctx.stroke();
  }

  // Sun
  ctx.fillStyle = '#FCD34D';
  ctx.beginPath();
  ctx.arc(centerX - 250, centerY - 150, 50, 0, 2 * Math.PI);
  ctx.fill();

  // Sun rays
  ctx.strokeStyle = '#FCD34D';
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(centerX - 250 + Math.cos(angle) * 65, centerY - 150 + Math.sin(angle) * 65);
    ctx.lineTo(centerX - 250 + Math.cos(angle) * 85, centerY - 150 + Math.sin(angle) * 85);
    ctx.stroke();
  }

  // Arrow
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(centerX - 20, centerY - 40);
  ctx.lineTo(centerX + 80, centerY - 40);
  ctx.lineTo(centerX + 60, centerY - 60);
  ctx.moveTo(centerX + 80, centerY - 40);
  ctx.lineTo(centerX + 60, centerY - 20);
  ctx.stroke();

  // House
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(centerX + 120, centerY - 60, 100, 80);
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(centerX + 100, centerY - 60);
  ctx.lineTo(centerX + 170, centerY - 120);
  ctx.lineTo(centerX + 240, centerY - 60);
  ctx.closePath();
  ctx.fill();

  // Labels
  ctx.font = '32px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('太陽光発電', centerX - 90, centerY + 60);
  ctx.fillText('家庭', centerX + 170, centerY + 60);
}

function drawImprovedBatteryDiagram(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;

  // Battery outline
  ctx.strokeStyle = '#003366';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.rect(centerX - 100, centerY - 60, 200, 120);
  ctx.stroke();

  // Battery terminals
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(centerX - 120, centerY - 20, 20, 40);
  ctx.fillStyle = '#10B981';
  ctx.fillRect(centerX + 100, centerY - 20, 20, 40);

  // Battery level
  ctx.fillStyle = '#10B981';
  ctx.fillRect(centerX - 90, centerY - 50, 160, 100);

  // Labels
  ctx.font = '36px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('リチウムイオン電池', centerX, centerY + 120);
  ctx.fillText('−', centerX - 110, centerY + 10);
  ctx.fillText('＋', centerX + 110, centerY + 10);
}

function drawImprovedBreakerPanel(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;

  // Panel box
  ctx.strokeStyle = '#666666';
  ctx.lineWidth = 6;
  ctx.fillStyle = '#F3F4F6';
  ctx.fillRect(centerX - 120, centerY - 120, 240, 240);
  ctx.strokeRect(centerX - 120, centerY - 120, 240, 240);

  // Main breaker
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(centerX - 90, centerY - 90, 180, 45);
  ctx.strokeRect(centerX - 90, centerY - 90, 180, 45);

  // Individual breakers
  const breakerWidth = 50;
  const breakerHeight = 30;
  for (let i = 0; i < 6; i++) {
    const x = centerX - 90 + (i % 3) * 60;
    const y = centerY - 15 + Math.floor(i / 3) * 45;
    ctx.fillStyle = '#10B981';
    ctx.fillRect(x, y, breakerWidth, breakerHeight);
    ctx.strokeRect(x, y, breakerWidth, breakerHeight);
  }

  // Labels
  ctx.font = '28px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('主幹ブレーカー', centerX, centerY - 50);
  ctx.fillText('分岐ブレーカー', centerX, centerY + 150);
}

function drawImprovedGenericDiagram(ctx, width, height, description) {
  const centerX = width / 2;
  const centerY = height / 2;

  // Generic tech illustration
  ctx.strokeStyle = '#003366';
  ctx.lineWidth = 6;

  // Draw some generic shapes
  ctx.beginPath();
  ctx.rect(centerX - 120, centerY - 60, 100, 120);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(centerX + 60, centerY, 60, 0, 2 * Math.PI);
  ctx.stroke();

  // Connect with arrow
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(centerX - 20, centerY);
  ctx.lineTo(centerX, centerY);
  ctx.lineTo(centerX - 15, centerY - 15);
  ctx.moveTo(centerX, centerY);
  ctx.lineTo(centerX - 15, centerY + 15);
  ctx.stroke();

  // Add description text
  ctx.font = '32px Arial';
  ctx.fillStyle = '#444444';
  ctx.textAlign = 'center';
  const words = description.split(' ').slice(0, 3);
  ctx.fillText(words.join(' '), centerX, centerY + 150);
}

// API functions with user confirmation
async function generateImageWithDALLE(prompt, title, estimatedCost) {
  console.log(`\n🎨 GPT-Image-1 画像生成の提案`);
  console.log(`タイトル: ${title}`);
  console.log(`生成プロンプト: ${prompt}`);
  console.log(`推定コスト: $${estimatedCost.toFixed(3)} USD`);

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
    return Buffer.from(b64, 'base64');
  } catch (error) {
    console.log('❌ API呼び出しエラー:', error.message);
    console.log('エラー詳細:', error);
    return null;
  }
}

async function searchUnsplashImage(query, title) {
  console.log(`\n📸 Unsplash画像検索の提案`);
  console.log(`タイトル: ${title}`);
  console.log(`検索キーワード: ${query}`);
  console.log(`推定コスト: 無料 (制限内)`);

  const confirm = await askUser('この画像を検索しますか？ (y/n): ');
  if (confirm !== 'y' && confirm !== 'yes') {
    console.log('⏭️  スキップしました');
    return null;
  }

  if (!process.env.UNSPLASH_ACCESS_KEY) {
    console.log('❌ Unsplash API キーが設定されていません');
    return null;
  }

  try {
    console.log('🔍 画像を検索中...');
    const fetch = (await import('node-fetch')).default;
    const response = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`, {
      headers: {
        'Authorization': `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
      },
    });

    const data = await response.json();
    if (data.results && data.results[0]) {
      console.log('✅ 画像検索完了');
      return await downloadImage(data.results[0].urls.regular);
    } else {
      console.log('❌ 適切な画像が見つかりませんでした');
      return null;
    }
  } catch (error) {
    console.log('❌ API呼び出しエラー:', error.message);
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
        reject(new Error(`HTTP ${response.statusCode}: ${response.statusMessage}`));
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

async function getImageForSlide(slideData, slideIndex, title) {
  const notes = slideData.notes || '';

  if (!notes) {
    return null;
  }

  console.log(`\n📋 スライド ${slideIndex + 1}: ${slideData.header}`);
  console.log(`画像要求: ${notes}`);

  const options = [];

  // Option 1: Technical diagram (free)
  if (notes.includes('図') || notes.includes('模式図') || notes.includes('三角形')) {
    options.push({
      type: 'diagram',
      description: '技術図表を自動生成 (無料)',
      cost: 0
    });
  }

  // Option 2: GPT-Image-1 (paid)
  if (notes.includes('イラスト') || notes.includes('写真')) {
    const prompt = await generateDALLEPrompt(notes, title);
    options.push({
      type: 'dalle',
      description: 'GPT-Image-1でカスタムイラスト生成',
      cost: CONFIG.API_COSTS.GPT_IMAGE_AUTO,
      prompt: prompt
    });
  }

  // Option 3: Unsplash (free with limits)
  const searchQuery = extractKeywords(notes);
  if (searchQuery) {
    options.push({
      type: 'unsplash',
      description: 'Unsplashでストック写真検索 (無料)',
      cost: 0,
      query: searchQuery
    });
  }

  if (options.length === 0) {
    console.log('⏭️  画像生成オプションがありません');
    return null;
  }

  // Show options to user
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

  switch (selectedOption.type) {
    case 'diagram':
      console.log('🔧 技術図表を生成中...');
      return generateTechnicalDiagram(notes, title);

    case 'dalle':
      return await generateImageWithDALLE(selectedOption.prompt, title, selectedOption.cost);

    case 'unsplash':
      return await searchUnsplashImage(selectedOption.query, title);

    default:
      return null;
  }
}

function extractKeywords(text) {
  // Extract relevant keywords for image search
  const keywords = text.match(/[ぁ-んァ-ヶー一-龠]+/g) || [];
  return keywords.slice(0, 3).join(' ');
}

async function createPresentationWithUserConfirmation(item, outputDir) {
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

    // Generate image with user confirmation
    const imageBuffer = await getImageForSlide(slideDef, idx, item.title);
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
      // Last slide: emphasized CTA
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

  const fileName = `${item.id || item.title}_interactive.pptx`;
  const filePath = path.join(outputDir, fileName);
  await pptx.writeFile({ fileName: filePath });
  return filePath;
}

async function main() {
  console.log('🚀 インタラクティブスライド生成システム');
  console.log('=====================================');

  // Check API keys
  console.log('\n🔑 API設定状況:');
  console.log(`OpenAI API: ${process.env.OPENAI_API_KEY ? '✅ 設定済み' : '❌ 未設定'}`);
  console.log(`Unsplash API: ${process.env.UNSPLASH_ACCESS_KEY ? '✅ 設定済み' : '❌ 未設定'}`);

  if (!process.env.OPENAI_API_KEY && !process.env.UNSPLASH_ACCESS_KEY) {
    console.log('\n⚠️  APIキーが設定されていません。技術図表のみ生成可能です。');
    console.log('APIキーの設定方法は README_API_INTEGRATION.md を参照してください。');
  }

  const inputJson = process.argv[2] || path.join(__dirname, 'content_ideas.json');
  const outputDir = process.argv[3] || path.join(__dirname, 'output_interactive');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  const data = JSON.parse(fs.readFileSync(inputJson, 'utf8'));

  console.log(`\n📊 ${data.length}個のプレゼンテーションを処理します`);

  const startFrom = await askUser('開始位置を指定してください (1-' + data.length + ', Enterで1から): ');
  const startIndex = startFrom ? Math.max(0, parseInt(startFrom) - 1) : 0;

  let totalCost = 0;

  for (let i = startIndex; i < data.length; i++) {
    const item = data[i];
    try {
      console.log(`\n📈 進捗: ${i + 1}/${data.length}`);
      await createPresentationWithUserConfirmation(item, outputDir);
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
  console.log(`出力先: ${outputDir}`);
  if (totalCost > 0) {
    console.log(`推定API使用料: $${totalCost.toFixed(3)} USD`);
  }

  rl.close();
}

if (require.main === module) {
  main().catch((err) => {
    console.error('❌ システムエラー:', err);
    rl.close();
    process.exit(1);
  });
}