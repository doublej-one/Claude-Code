import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { pdf } from 'pdf-to-img';
import Tesseract from 'tesseract.js';

const pdfPath = 'C:\\Users\\Jiwon\\Downloads\\Blueprint_of_Certainty_(4).pdf';
const outDir = 'C:\\Jiwon\\Claude-Project\\pdf_pages';
mkdirSync(outDir, { recursive: true });

console.log('PDF를 이미지로 변환 중...');

let pageNum = 0;
const imagePaths = [];

for await (const image of await pdf(pdfPath, { scale: 2 })) {
  pageNum++;
  const imgPath = `${outDir}\\page_${pageNum}.png`;
  writeFileSync(imgPath, image);
  imagePaths.push(imgPath);
  console.log(`  페이지 ${pageNum} 이미지 저장: ${imgPath}`);
}

console.log(`\n총 ${pageNum}페이지 변환 완료. OCR 시작...\n`);

let fullText = '';
for (let i = 0; i < imagePaths.length; i++) {
  process.stdout.write(`OCR 처리: 페이지 ${i+1}/${imagePaths.length}...`);
  const result = await Tesseract.recognize(imagePaths[i], 'eng', { logger: () => {} });
  const text = result.data.text;
  fullText += `\n=== 페이지 ${i+1} ===\n${text}\n`;
  console.log(` 완료 (${text.length}자)`);
}

console.log('\n\n========== 전체 추출 텍스트 ==========\n');
console.log(fullText);
