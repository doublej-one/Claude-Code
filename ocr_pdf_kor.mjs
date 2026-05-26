import Tesseract from 'tesseract.js';
import { existsSync, readdirSync } from 'fs';
import { join } from 'path';

const outDir = 'C:\\Jiwon\\Claude-Project\\pdf_pages';
const pages = readdirSync(outDir).filter(f => f.endsWith('.png')).sort((a, b) => {
  const n1 = parseInt(a.match(/\d+/)[0]);
  const n2 = parseInt(b.match(/\d+/)[0]);
  return n1 - n2;
});

console.log(`${pages.length}개 이미지에 한국어 OCR 적용 중...\n`);

let fullText = '';
for (let i = 0; i < pages.length; i++) {
  const imgPath = join(outDir, pages[i]);
  process.stdout.write(`페이지 ${i+1}/${pages.length} OCR 처리 중...`);

  const result = await Tesseract.recognize(imgPath, 'kor+eng', { logger: () => {} });
  const text = result.data.text.trim();
  fullText += `\n=== 페이지 ${i+1} ===\n${text}\n`;
  console.log(` 완료`);
}

console.log('\n\n========== 전체 추출 텍스트 ==========\n');
console.log(fullText);
