import { readFileSync } from 'fs';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const pdfPath = 'C:\\Users\\Jiwon\\Downloads\\Blueprint_of_Certainty_(4).pdf';
const data = new Uint8Array(readFileSync(pdfPath));

const loadingTask = pdfjsLib.getDocument({ data });
const pdf = await loadingTask.promise;

console.log(`총 페이지: ${pdf.numPages}`);

// 첫 페이지 상세 확인
const page = await pdf.getPage(1);
const textContent = await page.getTextContent();
console.log('텍스트 아이템 수:', textContent.items.length);
console.log('첫 번째 페이지 아이템:', JSON.stringify(textContent.items.slice(0, 5), null, 2));

// 페이지 뷰포트 정보
const viewport = page.getViewport({ scale: 1.0 });
console.log('페이지 크기:', viewport.width, 'x', viewport.height);

// 페이지 내 이미지/XObject 확인
const ops = await page.getOperatorList();
console.log('총 연산 수:', ops.fnArray.length);
// OPS.paintImageXObject = 85
const imageOps = ops.fnArray.filter(fn => fn === 85);
console.log('이미지 수:', imageOps.length);
