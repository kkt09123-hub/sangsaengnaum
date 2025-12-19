# 상생나눔 사회적협동조합 웹사이트

> 참조 디자인(KBB, K-NCS, 제주관광) 수준의 고품질 랜딩 페이지

---

## 🎨 디자인 특징

- **참조 기반 설계**: KBB, K-NCS, 제주관광 웹사이트 분석
- **완전 반응형**: Desktop, Tablet, Mobile 최적화
- **고품질 UI/UX**: 부드러운 애니메이션, 호버 효과
- **접근성**: WCAG AA 기준, 키보드 네비게이션 지원
- **SEO 최적화**: Semantic HTML5, 메타 태그

---

## 📁 프로젝트 구조

```
website/
├── index.html              # 메인 HTML 파일
├── css/
│   └── style.css          # 통합 스타일시트
├── js/
│   └── script.js          # JavaScript 인터랙션
├── images/                # 이미지 폴더 (비어있음)
│   ├── hero/              # Hero 섹션 이미지
│   ├── patterns/          # 패턴/배경 이미지
│   ├── logos/             # 로고 파일
│   └── icons/             # 아이콘 파일
└── README.md              # 이 파일
```

---

## 🚀 실행 방법

### 1. 로컬에서 바로 열기
```
index.html 파일을 더블클릭하여 브라우저에서 열기
```

### 2. 로컬 서버로 실행 (권장)

#### Python 사용
```bash
# 웹사이트 폴더로 이동
cd website

# Python 3으로 서버 실행
python -m http.server 8000

# 브라우저에서 http://localhost:8000 접속
```

#### Node.js 사용
```bash
# http-server 설치 (한 번만)
npm install -g http-server

# 서버 실행
cd website
http-server -p 8000

# 브라우저에서 http://localhost:8000 접속
```

#### VS Code Live Server
```
1. VS Code에서 index.html 열기
2. 마우스 우클릭
3. "Open with Live Server" 선택
```

---

## 📋 현재 상태

### ✅ 완료된 항목
- [x] HTML 구조 (Semantic HTML5)
- [x] CSS 스타일링 (디자인 시스템 기반)
- [x] JavaScript 인터랙션
- [x] 반응형 디자인 (Mobile/Tablet/Desktop)
- [x] Placeholder 이미지 (임시)
- [x] 스크롤 애니메이션
- [x] 모바일 메뉴
- [x] 폼 유효성 검사

### ⏳ 진행 필요 항목
- [ ] 실제 이미지 삽입
- [ ] 로고 파일 추가
- [ ] 아이콘 최적화
- [ ] 크로스 브라우저 테스트
- [ ] 성능 최적화
- [ ] 배포

---

## 🖼️ 이미지 교체 방법

현재 웹사이트는 **Placeholder 이미지**를 사용 중입니다.
실제 이미지를 준비하여 교체하세요.

### 필수 이미지 목록

1. **Hero 배경 이미지**
   - 파일: `images/hero/hero-background.jpg`
   - 크기: 1920 x 1080px
   - 예시: 공공기관 건물, 악수, 농산물

2. **CTA 패턴 이미지**
   - 파일: `images/patterns/cta-pattern.png`
   - 크기: 1920 x 600px
   - 예시: 네트워크 패턴, 도시 전경

3. **로고**
   - 파일: `images/logos/logo.png`
   - 크기: 200 x 80px (투명 배경)

### 이미지 교체 단계

1. **이미지 폴더 생성**
```bash
mkdir -p images/hero images/patterns images/logos images/icons
```

2. **이미지 파일 복사**
```bash
# 준비한 이미지를 해당 폴더에 복사
cp hero-background.jpg website/images/hero/
cp cta-pattern.png website/images/patterns/
cp logo.png website/images/logos/
```

3. **HTML 수정**
```html
<!-- index.html에서 placeholder를 실제 이미지로 교체 -->

<!-- Before -->
<div class="image-placeholder hero-image">...</div>

<!-- After -->
<img src="images/hero/hero-background.jpg" alt="Hero Background" class="hero-image">
```

4. **CSS 수정 (필요 시)**
```css
/* style.css에서 placeholder 스타일 제거 */
.image-placeholder {
  display: none; /* 또는 삭제 */
}
```

자세한 이미지 요구사항은 `../디자인/이미지_요구사항.md` 참조

---

## 🎨 색상 커스터마이징

`css/style.css` 파일 상단의 CSS 변수를 수정하세요.

```css
:root {
  /* 메인 색상 변경 */
  --color-primary-dark: #1B4965;    /* 네이비 블루 */
  --color-secondary: #62B5B6;       /* 틸 */
  --color-accent: #00a67a;          /* 그린 */

  /* 배경 색상 */
  --color-bg-white: #FFFFFF;
  --color-bg-light: #F5F7F9;

  /* 텍스트 색상 */
  --color-text-primary: #1a1a1a;
  --color-text-secondary: #4a5568;
}
```

---

## 📝 콘텐츠 수정 방법

### 1. 연락처 정보 변경
`index.html`에서 검색 (Ctrl+F):
```html
<!-- 전화번호 -->
tel:062-956-6577    → 새 전화번호로 변경

<!-- 이메일 -->
mailto:shn2017@naver.com    → 새 이메일로 변경

<!-- 주소 -->
광주광역시 북구 첨단과기로 313번길 5    → 새 주소로 변경
```

### 2. 사업 내용 수정
`index.html`에서 `.service-card` 섹션 찾아서 수정:
```html
<h3 class="service-title">농수산물·특산품·명절선물</h3>
<p class="service-description">
  지역 농수산물과 특산품을 활용한 명절·기념일 선물세트 공급
</p>
```

### 3. 회사 소개 수정
Hero 섹션, Values 섹션, Footer 등에서 텍스트 직접 수정

---

## 🔧 기능 설명

### 1. 모바일 메뉴
- 768px 이하에서 햄버거 메뉴로 전환
- 메뉴 외부 클릭 또는 ESC 키로 닫기
- 부드러운 슬라이드 애니메이션

### 2. Smooth Scroll
- 네비게이션 링크 클릭 시 부드럽게 스크롤
- 헤더 높이 자동 계산

### 3. 스크롤 애니메이션
- 섹션이 뷰포트에 들어올 때 Fade In + Slide Up
- Intersection Observer API 사용

### 4. 폼 검증
- 필수 항목 체크
- 이메일 형식 검증
- 전화번호 자동 포맷팅 (010-0000-0000)

### 5. Scroll to Top
- 300px 이상 스크롤 시 버튼 표시
- 클릭 시 부드럽게 최상단으로 이동

---

## 🌐 배포 방법

### 1. GitHub Pages (무료)
```bash
1. GitHub 저장소 생성
2. website 폴더 내용을 루트에 업로드
3. Settings > Pages에서 배포 설정
4. https://username.github.io/repo-name 로 접속
```

### 2. Netlify (무료, 추천)
```bash
1. https://netlify.com 접속
2. "Add new site" > "Deploy manually"
3. website 폴더를 드래그 앤 드롭
4. 자동 배포 완료 (https://random-name.netlify.app)
5. 커스텀 도메인 연결 가능
```

### 3. Vercel (무료)
```bash
1. https://vercel.com 접속
2. "Import Project" 선택
3. website 폴더 업로드
4. 자동 배포 (https://project-name.vercel.app)
```

### 4. 호스팅 업체 (Cafe24, 가비아 등)
```bash
1. FTP 클라이언트 (FileZilla) 설치
2. 호스팅 서버 접속
3. website 폴더의 모든 파일을 public_html/ 에 업로드
4. 도메인으로 접속
```

---

## 📊 성능 최적화 체크리스트

배포 전 최적화:

- [ ] 이미지 압축 (TinyPNG, Squoosh)
- [ ] CSS/JS 압축 (Minify)
- [ ] 불필요한 코드 제거
- [ ] Lazy Loading 적용
- [ ] 캐싱 설정
- [ ] HTTPS 적용
- [ ] CDN 사용 (선택)

**목표 성능:**
- Lighthouse Performance: 90+
- First Contentful Paint: 1.8초 이하
- Largest Contentful Paint: 2.5초 이하
- Time to Interactive: 3.8초 이하

---

## 🧪 테스트 체크리스트

### 기능 테스트
- [ ] 모든 링크 동작 확인
- [ ] 전화번호 클릭 시 전화 앱 실행 (모바일)
- [ ] 이메일 클릭 시 메일 앱 실행
- [ ] 폼 제출 동작
- [ ] 모바일 메뉴 토글
- [ ] Scroll to Top 버튼

### 반응형 테스트
- [ ] Desktop (1920px, 1440px, 1280px)
- [ ] Tablet (1024px, 768px)
- [ ] Mobile (375px, 360px, 414px)

### 브라우저 테스트
- [ ] Chrome (최신)
- [ ] Firefox (최신)
- [ ] Safari (최신)
- [ ] Edge (최신)
- [ ] 모바일 Safari (iOS)
- [ ] 모바일 Chrome (Android)

### 접근성 테스트
- [ ] 키보드 네비게이션
- [ ] 스크린 리더 호환
- [ ] 색상 대비 (WCAG AA)
- [ ] Focus 표시

---

## 🛠️ 트러블슈팅

### 문제: 이미지가 표시되지 않음
```
해결: images/ 폴더 경로 확인
HTML에서 경로가 올바른지 확인 (대소문자 구분)
```

### 문제: 모바일 메뉴가 작동하지 않음
```
해결: 브라우저 콘솔(F12)에서 JavaScript 오류 확인
script.js 파일이 제대로 로드되는지 확인
```

### 문제: 폰트가 적용되지 않음
```
해결: 인터넷 연결 확인 (Google Fonts CDN)
또는 로컬 폰트 파일 다운로드하여 사용
```

### 문제: CSS가 적용되지 않음
```
해결: 브라우저 캐시 삭제 (Ctrl + Shift + R)
style.css 파일 경로 확인
```

---

## 📞 지원

문제가 발생하거나 질문이 있으시면:

- 📧 이메일: shn2017@naver.com
- 📱 전화: 062-956-6577
- 📂 문서: `../디자인/` 폴더의 모든 문서 참조

---

## 📝 업데이트 로그

### Version 1.0 (2025-12-18)
- ✅ 초기 HTML/CSS/JS 구조 완성
- ✅ 디자인 시스템 적용
- ✅ 반응형 디자인 구현
- ✅ Placeholder 이미지 사용
- ✅ 모든 인터랙션 구현

---

**개발**: Claude Code
**디자인 참조**: KBB, K-NCS, 제주관광
**버전**: 1.0
**최종 수정**: 2025-12-18
