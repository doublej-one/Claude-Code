import { readFileSync } from 'fs';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const pdfPath = 'C:\\Users\\Jiwon\\Downloads\\Blueprint_of_Certainty_(4).pdf';
const data = new Uint8Array(readFileSync(pdfPath));

const loadingTask = pdfjsLib.getDocument({ data });
const pdf = await loadingTask.promise;

console.log(`총 페이지: ${pdf.numPages}`);
console.log('='.repeat(60));

for (let i = 1; i <= pdf.numPages; i++) {
  const page = await pdf.getPage(i);
  const textContent = await page.getTextContent();
  const text = textContent.items.map(item => item.str).join(' ');
  console.log(`\n--- 페이지 ${i} ---`);
  console.log(text);
}
