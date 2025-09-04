require('dotenv').config();
const fs = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');
const https = require('https');
const { createCanvas } = require('canvas');

/*
 * generate_slides_with_images.js
 *
 * Enhanced version that generates PowerPoint slides with AI-generated images
 * and technical diagrams based on the notes field in the JSON data.
 *
 * Features:
 * - DALL-E 3 API integration for custom illustrations
 * - Unsplash API for stock photos
 * - Canvas-based technical diagram generation
 * - Automatic image insertion into slides
 *
 * Usage: node generate_slides_with_images.js [inputJson] [outputDir]
 */

// Configuration
const CONFIG = {
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  UNSPLASH_ACCESS_KEY: process.env.UNSPLASH_ACCESS_KEY,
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
  }
};

// Image generation functions
async function generateImageWithDALLE(prompt, imageType = 'illustration') {
  if (!CONFIG.OPENAI_API_KEY) {
    console.log('OpenAI API key not found, skipping DALL-E generation');
    return null;
  }

  const enhancedPrompt = `${prompt}. Style: clean, educational, professional illustration suitable for presentation slides. 16:9 aspect ratio.`;

  try {
    const fetch = (await import('node-fetch')).default;
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CONFIG.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-image-1',
        prompt: enhancedPrompt,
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
      return null;
    }

    const data = await response.json();
    
    // OpenAI の標準エラー形式にも対応
    if (data.error) {
      console.error('❌ OpenAI APIエラー:', data.error.message || data.error);
      return null;
    }
    
    if (data.data && data.data[0]) {
      console.log('✅ 画像生成完了');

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

      // Check different possible data formats
      if (data.data[0].b64_json) {
        // Base64データの場合
        console.log('📄 Base64データから画像を生成');
        return Buffer.from(data.data[0].b64_json, 'base64');
      } else if (data.data[0].url) {
        // URLの場合
        return await downloadImage(data.data[0].url);
      } else {
        console.log('❌ 画像データが見つかりません');
        return null;
      }
    }
  } catch (error) {
    console.error('DALL-E generation failed:', error.message);
  }
  return null;
}

async function searchUnsplashImage(query) {
  if (!CONFIG.UNSPLASH_ACCESS_KEY) {
    console.log('Unsplash API key not found, skipping stock photo search');
    return null;
  }

  try {
    const fetch = (await import('node-fetch')).default;
    const response = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`, {
      headers: {
        'Authorization': `Client-ID ${CONFIG.UNSPLASH_ACCESS_KEY}`,
      },
    });

    const data = await response.json();
    if (data.results && data.results[0]) {
      return await downloadImage(data.results[0].urls.regular);
    }
  } catch (error) {
    console.error('Unsplash search failed:', error.message);
  }
  return null;
}

async function downloadImage(url) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    https.get(url, (response) => {
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => {
        const buffer = Buffer.concat(chunks);
        resolve(buffer);
      });
    }).on('error', reject);
  });
}

function generateTechnicalDiagram(description, width = 800, height = 450) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#F7F9FB';
  ctx.fillRect(0, 0, width, height);

  // Basic diagram based on description
  ctx.strokeStyle = '#003366';
  ctx.lineWidth = 3;
  ctx.font = '24px Arial';
  ctx.fillStyle = '#003366';

  if (description.includes('三角形') || description.includes('オーム')) {
    // Draw Ohm's law triangle
    drawOhmsLawTriangle(ctx, width, height);
  } else if (description.includes('電線') || description.includes('鳥')) {
    // Draw bird on wire diagram
    drawBirdOnWire(ctx, width, height);
  } else if (description.includes('回路') || description.includes('配線')) {
    // Draw basic circuit
    drawBasicCircuit(ctx, width, height);
  } else {
    // Generic technical diagram
    drawGenericDiagram(ctx, width, height, description);
  }

  return canvas.toBuffer('image/png');
}

function drawOhmsLawTriangle(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;
  const size = 150;

  // Draw triangle
  ctx.beginPath();
  ctx.moveTo(centerX, centerY - size);
  ctx.lineTo(centerX - size, centerY + size);
  ctx.lineTo(centerX + size, centerY + size);
  ctx.closePath();
  ctx.stroke();

  // Add labels
  ctx.fillText('V', centerX - 10, centerY - size + 40);
  ctx.fillText('I', centerX - size + 20, centerY + size - 10);
  ctx.fillText('R', centerX + size - 30, centerY + size - 10);

  // Add formulas
  ctx.font = '18px Arial';
  ctx.fillText('V = I × R', centerX - 50, centerY + size + 40);
  ctx.fillText('I = V ÷ R', centerX - 50, centerY + size + 65);
  ctx.fillText('R = V ÷ I', centerX - 50, centerY + size + 90);
}

function drawBirdOnWire(ctx, width, height) {
  const wireY = height / 2;

  // Draw power line
  ctx.beginPath();
  ctx.moveTo(50, wireY);
  ctx.lineTo(width - 50, wireY);
  ctx.stroke();

  // Draw bird (simplified)
  ctx.fillStyle = '#444444';
  ctx.beginPath();
  ctx.ellipse(width / 2, wireY - 20, 30, 15, 0, 0, 2 * Math.PI);
  ctx.fill();

  // Add labels
  ctx.fillStyle = '#003366';
  ctx.font = '18px Arial';
  ctx.fillText('同じ電位', width / 2 - 40, wireY - 50);
  ctx.fillText('電位差なし → 電流なし', width / 2 - 80, wireY + 50);
}

function drawBasicCircuit(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = 100;

  // Draw circuit
  ctx.beginPath();
  ctx.rect(centerX - radius, centerY - radius, radius * 2, radius * 2);
  ctx.stroke();

  // Add components
  ctx.fillText('電源', centerX - radius - 40, centerY - radius / 2);
  ctx.fillText('負荷', centerX + radius / 2, centerY - radius / 2);
}

function drawGenericDiagram(ctx, width, height, description) {
  // Simple placeholder diagram
  ctx.fillText('技術図解', width / 2 - 50, height / 2 - 20);
  ctx.fillText(description.substring(0, 30) + '...', width / 2 - 100, height / 2 + 20);
}

async function getImageForSlide(slideData, slideIndex) {
  const notes = slideData.notes || '';

  // Determine image type and generate appropriate image
  if (notes.includes('イラスト') || notes.includes('写真')) {
    // Try DALL-E first, fallback to Unsplash
    let imageBuffer = await generateImageWithDALLE(notes);
    if (!imageBuffer) {
      const searchQuery = extractKeywords(notes);
      imageBuffer = await searchUnsplashImage(searchQuery);
    }
    return imageBuffer;
  } else if (notes.includes('図') || notes.includes('模式図') || notes.includes('三角形')) {
    // Generate technical diagram
    return generateTechnicalDiagram(notes);
  }

  return null;
}

function extractKeywords(text) {
  // Extract relevant keywords for image search
  const keywords = text.match(/[ぁ-んァ-ヶー一-龠]+/g) || [];
  return keywords.slice(0, 3).join(' ');
}

async function createPresentationWithImages(item, outputDir) {
  const pptx = new pptxgen();
  pptx.defineLayout({ name: '16x9', width: 10, height: 5.625 });
  pptx.layout = '16x9';

  console.log(`Processing: ${item.title}`);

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

    // Generate and add image if specified in notes
    const imageBuffer = await getImageForSlide(slideDef, idx);
    if (imageBuffer) {
      try {
        slide.addImage({
          data: imageBuffer,
          x: 5.5,
          y: 1.2,
          w: 4,
          h: 2.5,
        });
      } catch (error) {
        console.error(`Failed to add image to slide ${idx + 1}:`, error.message);
      }
    }

    // Add body text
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
          w: imageBuffer ? 4.5 : 8.5,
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

  const fileName = `${item.id || item.title}_with_images.pptx`;
  const filePath = path.join(outputDir, fileName);
  await pptx.writeFile({ fileName: filePath });
  return filePath;
}

async function main() {
  const inputJson = process.argv[2] || path.join(__dirname, 'content_ideas.json');
  const outputDir = process.argv[3] || path.join(__dirname, 'output_with_images');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  const data = JSON.parse(fs.readFileSync(inputJson, 'utf8'));

  console.log(`Generating ${data.length} presentations with images...`);
  console.log('This may take several minutes due to API calls...\n');

  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    try {
      await createPresentationWithImages(item, outputDir);
      console.log(`✓ Generated: ${item.title} (${i + 1}/${data.length})`);
    } catch (error) {
      console.error(`✗ Failed: ${item.title} - ${error.message}`);
    }

    // Add delay to respect API rate limits
    if (i < data.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  console.log(`\nCompleted! Generated presentations in ${outputDir}`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}