require('dotenv').config();
const fs = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');
const { createCanvas } = require('canvas');

/*
 * demo_with_diagrams.js
 *
 * Demo version that generates PowerPoint slides with technical diagrams
 * without requiring external API keys. Uses Canvas to create diagrams
 * based on the content.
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
  }
};

function generateTechnicalDiagram(description, title, width = 800, height = 450) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#F7F9FB';
  ctx.fillRect(0, 0, width, height);

  // Border
  ctx.strokeStyle = '#E0E0E0';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, width - 20, height - 20);

  // Title
  ctx.font = 'bold 24px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText(title.substring(0, 30), width / 2, 50);

  // Reset text alignment
  ctx.textAlign = 'left';
  ctx.font = '18px Arial';
  ctx.fillStyle = '#444444';

  // Generate diagram based on content
  if (description.includes('三角形') || description.includes('オーム')) {
    drawOhmsLawTriangle(ctx, width, height);
  } else if (description.includes('電線') || description.includes('鳥')) {
    drawBirdOnWire(ctx, width, height);
  } else if (description.includes('回路') || description.includes('配線')) {
    drawBasicCircuit(ctx, width, height);
  } else if (description.includes('発電') || description.includes('太陽光')) {
    drawPowerGeneration(ctx, width, height);
  } else if (description.includes('電池') || description.includes('充電')) {
    drawBatteryDiagram(ctx, width, height);
  } else if (description.includes('ブレーカー') || description.includes('分電盤')) {
    drawBreakerPanel(ctx, width, height);
  } else {
    drawGenericTechDiagram(ctx, width, height, description);
  }

  return canvas.toBuffer('image/png');
}

function drawOhmsLawTriangle(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;
  const size = 120;

  // Draw triangle
  ctx.strokeStyle = '#003366';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(centerX, centerY - size);
  ctx.lineTo(centerX - size, centerY + size);
  ctx.lineTo(centerX + size, centerY + size);
  ctx.closePath();
  ctx.stroke();

  // Fill triangle
  ctx.fillStyle = 'rgba(0, 51, 102, 0.1)';
  ctx.fill();

  // Add labels
  ctx.font = 'bold 32px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('V', centerX, centerY - size + 50);
  ctx.fillText('I', centerX - size + 30, centerY + size - 20);
  ctx.fillText('R', centerX + size - 30, centerY + size - 20);

  // Add formulas
  ctx.font = '16px Arial';
  ctx.fillStyle = '#444444';
  ctx.fillText('V = I × R', centerX, centerY + size + 40);
  ctx.fillText('I = V ÷ R', centerX, centerY + size + 65);
  ctx.fillText('R = V ÷ I', centerX, centerY + size + 90);
}

function drawBirdOnWire(ctx, width, height) {
  const wireY = height / 2;

  // Draw power lines
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(50, wireY);
  ctx.lineTo(width - 50, wireY);
  ctx.stroke();

  // Draw power poles
  ctx.strokeStyle = '#8B4513';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(100, wireY);
  ctx.lineTo(100, wireY + 80);
  ctx.moveTo(width - 100, wireY);
  ctx.lineTo(width - 100, wireY + 80);
  ctx.stroke();

  // Draw bird
  ctx.fillStyle = '#444444';
  ctx.beginPath();
  ctx.ellipse(width / 2, wireY - 25, 40, 20, 0, 0, 2 * Math.PI);
  ctx.fill();

  // Bird legs
  ctx.strokeStyle = '#FF6600';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 15, wireY - 5);
  ctx.lineTo(width / 2 - 15, wireY);
  ctx.moveTo(width / 2 + 15, wireY - 5);
  ctx.lineTo(width / 2 + 15, wireY);
  ctx.stroke();

  // Labels
  ctx.font = '18px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('同じ電位', width / 2, wireY - 70);
  ctx.fillText('電位差なし → 電流なし', width / 2, wireY + 120);
}

function drawBasicCircuit(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = 80;

  // Draw circuit outline
  ctx.strokeStyle = '#003366';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.rect(centerX - radius, centerY - radius, radius * 2, radius * 2);
  ctx.stroke();

  // Draw battery symbol
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(centerX - radius - 20, centerY - 20);
  ctx.lineTo(centerX - radius - 20, centerY + 20);
  ctx.moveTo(centerX - radius - 30, centerY - 10);
  ctx.lineTo(centerX - radius - 30, centerY + 10);
  ctx.stroke();

  // Draw resistor
  ctx.beginPath();
  ctx.rect(centerX + radius / 2, centerY - 10, 40, 20);
  ctx.stroke();

  // Labels
  ctx.font = '16px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('電源', centerX - radius - 25, centerY + 50);
  ctx.fillText('負荷', centerX + radius, centerY + 50);
}

function drawPowerGeneration(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;

  // Draw solar panel
  ctx.fillStyle = '#1E3A8A';
  ctx.fillRect(centerX - 100, centerY - 60, 80, 60);

  // Panel grid
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(centerX - 100 + i * 20, centerY - 60);
    ctx.lineTo(centerX - 100 + i * 20, centerY);
    ctx.stroke();
  }

  // Sun
  ctx.fillStyle = '#FCD34D';
  ctx.beginPath();
  ctx.arc(centerX - 150, centerY - 100, 30, 0, 2 * Math.PI);
  ctx.fill();

  // Sun rays
  ctx.strokeStyle = '#FCD34D';
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(centerX - 150 + Math.cos(angle) * 40, centerY - 100 + Math.sin(angle) * 40);
    ctx.lineTo(centerX - 150 + Math.cos(angle) * 55, centerY - 100 + Math.sin(angle) * 55);
    ctx.stroke();
  }

  // Arrow
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(centerX - 10, centerY - 30);
  ctx.lineTo(centerX + 50, centerY - 30);
  ctx.lineTo(centerX + 40, centerY - 40);
  ctx.moveTo(centerX + 50, centerY - 30);
  ctx.lineTo(centerX + 40, centerY - 20);
  ctx.stroke();

  // House
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(centerX + 70, centerY - 40, 60, 50);
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(centerX + 60, centerY - 40);
  ctx.lineTo(centerX + 100, centerY - 70);
  ctx.lineTo(centerX + 140, centerY - 40);
  ctx.closePath();
  ctx.fill();

  // Labels
  ctx.font = '16px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('太陽光発電', centerX - 60, centerY + 30);
  ctx.fillText('家庭', centerX + 100, centerY + 30);
}

function drawBatteryDiagram(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;

  // Battery outline
  ctx.strokeStyle = '#003366';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.rect(centerX - 60, centerY - 40, 120, 80);
  ctx.stroke();

  // Battery terminals
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(centerX - 70, centerY - 10, 10, 20);
  ctx.fillStyle = '#10B981';
  ctx.fillRect(centerX + 60, centerY - 10, 10, 20);

  // Battery level
  ctx.fillStyle = '#10B981';
  ctx.fillRect(centerX - 55, centerY - 35, 90, 70);

  // Labels
  ctx.font = '18px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('リチウムイオン電池', centerX, centerY + 70);
  ctx.fillText('−', centerX - 65, centerY + 5);
  ctx.fillText('＋', centerX + 65, centerY + 5);
}

function drawBreakerPanel(ctx, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;

  // Panel box
  ctx.strokeStyle = '#666666';
  ctx.lineWidth = 3;
  ctx.fillStyle = '#F3F4F6';
  ctx.fillRect(centerX - 80, centerY - 80, 160, 160);
  ctx.strokeRect(centerX - 80, centerY - 80, 160, 160);

  // Main breaker
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(centerX - 60, centerY - 60, 120, 30);
  ctx.strokeRect(centerX - 60, centerY - 60, 120, 30);

  // Individual breakers
  const breakerWidth = 35;
  const breakerHeight = 20;
  for (let i = 0; i < 6; i++) {
    const x = centerX - 60 + (i % 3) * 40;
    const y = centerY - 10 + Math.floor(i / 3) * 30;
    ctx.fillStyle = '#10B981';
    ctx.fillRect(x, y, breakerWidth, breakerHeight);
    ctx.strokeRect(x, y, breakerWidth, breakerHeight);
  }

  // Labels
  ctx.font = '14px Arial';
  ctx.fillStyle = '#003366';
  ctx.textAlign = 'center';
  ctx.fillText('主幹ブレーカー', centerX, centerY - 40);
  ctx.fillText('分岐ブレーカー', centerX, centerY + 80);
}

function drawGenericTechDiagram(ctx, width, height, description) {
  const centerX = width / 2;
  const centerY = height / 2;

  // Generic tech illustration
  ctx.strokeStyle = '#003366';
  ctx.lineWidth = 3;

  // Draw some generic shapes
  ctx.beginPath();
  ctx.rect(centerX - 80, centerY - 40, 60, 80);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(centerX + 40, centerY, 40, 0, 2 * Math.PI);
  ctx.stroke();

  // Connect with arrow
  ctx.beginPath();
  ctx.moveTo(centerX - 20, centerY);
  ctx.lineTo(centerX, centerY);
  ctx.lineTo(centerX - 10, centerY - 10);
  ctx.moveTo(centerX, centerY);
  ctx.lineTo(centerX - 10, centerY + 10);
  ctx.stroke();

  // Add description text
  ctx.font = '16px Arial';
  ctx.fillStyle = '#444444';
  ctx.textAlign = 'center';
  const words = description.split(' ').slice(0, 3);
  ctx.fillText(words.join(' '), centerX, centerY + 80);
}

async function createPresentationWithDiagrams(item, outputDir) {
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

    // Generate diagram if notes suggest it
    const notes = slideDef.notes || '';
    if (notes && (notes.includes('図') || notes.includes('イラスト') || notes.includes('模式図'))) {
      try {
        const diagramBuffer = generateTechnicalDiagram(notes, slideDef.header || item.title);
        slide.addImage({
          data: `data:image/png;base64,${diagramBuffer.toString('base64')}`,
          x: 5.5,
          y: 1.2,
          w: 4,
          h: 2.5,
        });
      } catch (error) {
        console.error(`Failed to add diagram to slide ${idx + 1}:`, error.message);
      }
    }

    // Add body text
    const hasImage = notes && (notes.includes('図') || notes.includes('イラスト') || notes.includes('模式図'));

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

  const fileName = `${item.id || item.title}_with_diagrams.pptx`;
  const filePath = path.join(outputDir, fileName);
  await pptx.writeFile({ fileName: filePath });
  return filePath;
}

async function main() {
  const inputJson = process.argv[2] || path.join(__dirname, 'content_ideas.json');
  const outputDir = process.argv[3] || path.join(__dirname, 'output_with_diagrams');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  const data = JSON.parse(fs.readFileSync(inputJson, 'utf8'));

  console.log(`Generating ${data.length} presentations with technical diagrams...`);
  console.log('This will create custom diagrams based on slide content.\n');

  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    try {
      await createPresentationWithDiagrams(item, outputDir);
      console.log(`✓ Generated: ${item.title} (${i + 1}/${data.length})`);
    } catch (error) {
      console.error(`✗ Failed: ${item.title} - ${error.message}`);
    }
  }

  console.log(`\nCompleted! Generated presentations with diagrams in ${outputDir}`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}