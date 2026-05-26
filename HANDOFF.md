# HANDOFF.md

이 파일은 이전 세션의 작업 내용을 정리한 인계 문서입니다.

---

## 작업 목표

`C:\Users\Jiwon\Downloads\Blueprint_of_Certainty_(4).pdf` 파일에서 텍스트를 추출하는 것.

---

## 환경 정보

- OS: Windows 11 Pro
- Shell: PowerShell (Bash 도 사용 가능)
- Node.js: v24.14.1 / npm: 11.11.0
- Python: **미설치** (Microsoft Store 별칭만 존재, 실행 불가)
- 작업 디렉토리: `C:\Jiwon\Claude-Project`
- git init 완료 (이번 세션에서 초기화, 아직 첫 커밋 없음)

---

## 시도한 것 / 성공·실패 기록

### 실패한 시도들

| 방법 | 결과 | 원인 |
|------|------|------|
| `Read` 툴로 PDF 직접 읽기 | 실패 | `pdftoppm` 미설치 |
| Python (pypdf, pdfplumber) | 실패 | Python 미설치 (MS Store 별칭만 존재) |
| `pdf-parse` npm 패키지 | 실패 | 모듈 구조가 변경되어 함수가 아님 (`PDFParse` 클래스형태로 export되나 동작 안 함) |
| `pdfjs-dist` + `canvas` 렌더링 | 실패 | `TypeError: Image or Canvas expected` — Node.js 환경에서 inline image 렌더링 호환성 문제 |
| `pdftotext` (Git 번들 poppler) | 빈 결과 | PDF에 텍스트 레이어 없음 (이미지 기반 스캔본) |

### 성공한 것들

1. **PDF 구조 파악**
   - 실제 페이지 수: **8페이지** (system reminder의 45페이지는 오정보)
   - 각 페이지: 이미지 1개 + 텍스트 0개 → 순수 이미지 기반 PDF (스캔본)
   - 페이지 해상도: 1376×768 px

2. **pdf-to-img + tesseract.js 조합으로 OCR 성공**
   - `pdf-to-img` : PDF 페이지 → PNG 이미지 변환 (scale 2배)
   - `tesseract.js` : `kor+eng` 모드로 OCR
   - 생성된 이미지: `C:\Jiwon\Claude-Project\pdf_pages\page_1.png` ~ `page_8.png`

3. **텍스트 추출 완료**
   - 전체 내용: 주문형 시스템반도체(ASIC) 개발 제안서
   - 핵심 주제: 기존 사후검증 방식의 문제 → 사전 예측 기반 무결점 모니터링 시스템 소개

---

## 추출된 텍스트 요약

| 페이지 | 내용 |
|--------|------|
| 1 | 제목: "주문형 시스템반도체 개발의 새로운 패러다임 / 사전 예측 기반 무결점 모니터링 시스템" |
| 2 | 고객 우려 / 기존 사후 검증 방식의 문제점 (리스크, 비용, 재작업) |
| 3 | 패러다임 전환 비교표 (사후 검증 vs 사전 예측) |
| 4 | 핵심 엔진: 무결점 시뮬레이션 엔진 / ASIC 오케스트레이션 / PPA Dashboard |
| 5 | 도식/다이어그램 페이지 (텍스트 추출 불가) |
| 6 | 양산성 리스크 제거를 위한 5단계 정밀 프로세스 |
| 7 | 불확실성 0% 리소스 라우팅 피드백 루프 설명 |
| 8 | 결론: 양산 REM(Production Integrity) 확보 및 성공률 극대화 |

---

## 생성된 임시 파일

모두 `C:\Jiwon\Claude-Project\` 아래에 있음. 필요 없으면 삭제 가능.

```
extract_pdf.mjs       # pdfjs-dist 텍스트 추출 시도 (실패)
check_pdf.mjs         # PDF 구조 확인용 (성공, 8페이지 이미지 기반 확인)
ocr_pdf.mjs           # pdfjs-dist + canvas 렌더링 OCR 시도 (실패)
ocr_pdf2.mjs          # pdf-to-img + tesseract.js 영어 OCR (부분 성공)
ocr_pdf_kor.mjs       # pdf-to-img + tesseract.js 한국어+영어 OCR (최종 성공)
pdf_pages/
  page_1.png ~ page_8.png   # PDF 페이지별 렌더링된 PNG 이미지
```

설치된 npm 패키지 (`node_modules` 존재):
- `pdf-parse` (오작동)
- `pdfjs-dist`
- `tesseract.js`
- `canvas`
- `pdf2img`
- `pdf-to-img` ← 실제 동작한 패키지

---

## 다음 에이전트를 위한 추천 다음 단계

1. **OCR 품질 개선이 필요하다면**
   - `ocr_pdf_kor.mjs`에서 scale 값을 2 → 3으로 높이면 인식률 향상 가능
   - 페이지 5는 순수 다이어그램이라 OCR 결과 없음 (별도 처리 불가)

2. **텍스트를 파일로 저장하려면**
   - `ocr_pdf_kor.mjs` 마지막에 `writeFileSync('output.txt', fullText)` 추가

3. **git 첫 커밋**
   - 아직 커밋 없음. `.gitignore`에 `node_modules/`, `pdf_pages/` 추가 후 커밋 권장

4. **임시 파일 정리**
   - 작업 스크립트들(`*.mjs`)과 `pdf_pages/` 폴더는 목적 달성 후 삭제 가능

---

*세션 날짜: 2026-05-26*
