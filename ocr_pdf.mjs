import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { createCanvas } from 'canvas';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import Tesseract from 'tesseract.js';

const pdfPath = 'C:\\Users\\Jiwon\\Downloads\\Blueprint_of_Certainty_(4).pdf';
const data = new Uint8Array(readFileSync(pdfPath));

// canvas NodeCanvasFactory for pdfjs
class NodeCanvasFactory {
  create(width, height) {
    const canvas = createCanvas(width, height);
    const context = canvas.getContext('2d');
    return { canvas, context };
  }
  reset(canvasAndContext, width, height) {
    canvasAndContext.canvas.width = width;
    canvasAndContext.canvas.height = height;
  }
  destroy(canvasAndContext) {
    canvasAndContext.canvas.width = 0;
    canvasAndContext.canvas.height = 0;
  }
}

const loadingTask = pdfjsLib.getDocument({ data });
const pdf = await loadingTask.promise;
const numPages = pdf.numPages;
console.log(`총 페이지: ${numPages}`);

mkdirSync('C:\\Jiwon\\Claude-Project\\pdf_pages', { recursive: true });

let fullText = '';

for (let pageNum = 1; pageNum <= numPages; pageNum++) {
  process.stdout.write(`페이지 ${pageNum}/${numPages} 처리 중...`);

  const page = await pdf.getPage(pageNum);
  const scale = 2.0;
  const viewport = page.getViewport({ scale });

  const canvasFactory = new NodeCanvasFactory();
  const { canvas, context } = canvasFactory.create(viewport.width, viewport.height);

  await page.render({
    canvasContext: context,
    viewport,
    canvasFactory,
  }).promise;

  const imgPath = `C:\\Jiwon\\Claude-Project\\pdf_pages\\page_${pageNum}.png`;
  const buffer = canvas.toBuffer('image/png');
  writeFileSync(imgPath, buffer);

  const result = await Tesseract.recognize(imgPath, 'eng', {
    logger: () => {},
  });

  const pageText = result.data.text;
  fullText += `\n=== 페이지 ${pageNum} ===\n${pageText}\n`;
  console.log(` 완료 (${pageText.length}자)`);
}

console.log('\n\n========== 전체 추출 텍스트 ==========\n');
console.log(fullText);
