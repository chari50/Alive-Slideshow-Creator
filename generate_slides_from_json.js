const fs = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');

/*
 * generate_slides_from_json.js
 *
 * This script reads a JSON file containing an array of content definitions
 * and produces a PowerPoint file for each entry. Each content entry must
 * include an `id`, `title`, `slides` array (with `header`, `body`,
 * and optional `notes`), and a `narration` field. The generated PPTX
 * files will be named after the content `id` (e.g. `idea1.pptx`).
 *
 * Usage: node generate_slides_from_json.js [inputJson] [outputDir]
 * If no input is provided, the script defaults to `content_ideas.json` in
 * the current directory and writes files to `./output`.
 */

async function createPresentation(item, outputDir) {
  const pptx = new pptxgen();
  pptx.defineLayout({ name: '16x9', width: 10, height: 5.625 });
  pptx.layout = '16x9';
  const COLORS = {
    background: 'F7F9FB',
    primary: '003366',
    secondary: '444444',
    accent: '007ACC',
  };
  const FONT = {
    face: 'Arial',
    titleSize: 28,
    bodySize: 14,
    ctaSize: 20,
  };
  item.slides.forEach((slideDef, idx) => {
    const slide = pptx.addSlide();
    slide.background = { fill: COLORS.background };
    // Header
    slide.addText(slideDef.header || '', {
      x: 0.5,
      y: 0.4,
      w: 9,
      h: 0.8,
      fontSize: FONT.titleSize,
      color: COLORS.primary,
      bold: true,
      fontFace: FONT.face,
      align: 'left',
    });
    // Body text
    if (idx !== item.slides.length - 1) {
      slide.addText(
        (slideDef.body || '').split('\n').map((line) => ({
          text: line + '\n',
          options: {
            fontSize: FONT.bodySize,
            color: COLORS.secondary,
            fontFace: FONT.face,
          },
        })),
        {
          x: 0.5,
          y: 1.6,
          w: 8.5,
          h: 3.5,
          wrap: true,
        }
      );
    } else {
      // Last slide: emphasised CTA
      slide.addText(slideDef.body || '', {
        x: 0.5,
        y: 2.5,
        w: 9,
        h: 2.0,
        fontSize: FONT.ctaSize,
        color: COLORS.primary,
        bold: true,
        align: 'center',
        valign: 'middle',
        wrap: true,
      });
    }
  });
  const fileName = `${item.id || item.title}.pptx`;
  const filePath = path.join(outputDir, fileName);
  await pptx.writeFile({ fileName: filePath });
  return filePath;
}

async function main() {
  const inputJson = process.argv[2] || path.join(__dirname, 'content_ideas.json');
  const outputDir = process.argv[3] || path.join(__dirname, 'output');
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);
  const data = JSON.parse(fs.readFileSync(inputJson, 'utf8'));
  for (const item of data) {
    await createPresentation(item, outputDir);
  }
  console.log(`Generated ${data.length} presentations in ${outputDir}`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}