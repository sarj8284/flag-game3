# 🌐 PWA 배포 가이드

## PWA란?

Progressive Web App - 웹사이트를 앱처럼 사용할 수 있게 해주는 기술입니다.

**장점:**
- ✅ 앱스토어 등록 불필요
- ✅ 설치 크기 작음
- ✅ 자동 업데이트
- ✅ 오프라인 동작
- ✅ 홈 화면에 추가 가능
- ✅ iOS, Android 모두 지원

## 📦 빌드

```bash
npm install
npm run build
```

→ `build/` 폴더 생성됨

## 🌍 배포 방법

### 1️⃣ GitHub Pages (무료, 추천)

#### a. GitHub 저장소 생성
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/flag-shisen-sho.git
git push -u origin main
```

#### b. GitHub Pages 설정
1. GitHub 저장소 → Settings → Pages
2. Source: "GitHub Actions" 선택
3. 자동 배포 설정

#### c. 배포 스크립트 추가
`package.json`에 추가:
```json
"homepage": "https://YOUR_USERNAME.github.io/flag-shisen-sho",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

설치 & 배포:
```bash
npm install --save-dev gh-pages
npm run deploy
```

**접속:** `https://YOUR_USERNAME.github.io/flag-shisen-sho`

---

### 2️⃣ Vercel (무료, 가장 쉬움)

#### a. Vercel CLI 설치
```bash
npm install -g vercel
```

#### b. 배포
```bash
vercel
```

몇 가지 질문에 답하면 자동 배포!

**또는 웹에서:**
1. https://vercel.com 접속
2. GitHub 연결
3. 저장소 선택
4. 자동 배포

**접속:** `https://YOUR_PROJECT.vercel.app`

---

### 3️⃣ Netlify (무료)

#### 방법 1: 드래그 앤 드롭
1. https://app.netlify.com/drop 접속
2. `build/` 폴더를 드래그

#### 방법 2: CLI
```bash
npm install -g netlify-cli
netlify deploy --prod
```

**접속:** `https://YOUR_SITE.netlify.app`

---

### 4️⃣ Firebase Hosting (무료)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

**접속:** `https://YOUR_PROJECT.web.app`

---

## 📱 PWA 설치 방법 (사용자용)

### Android (Chrome)
1. 웹사이트 접속
2. 주소창 옆 "홈 화면에 추가" 클릭
3. 확인

### iOS (Safari)
1. 웹사이트 접속
2. 공유 버튼 → "홈 화면에 추가"
3. 확인

### PC (Chrome)
1. 웹사이트 접속
2. 주소창 오른쪽 설치 아이콘 클릭
3. 확인

## 🎨 아이콘 생성

`generate-pwa-icons.html`을 브라우저에서 열어서:
1. 192x192 아이콘 다운로드
2. 512x512 아이콘 다운로드
3. `public/` 폴더에 저장

## ✅ PWA 체크리스트

배포 전 확인:
- [ ] `manifest.json` 설정 완료
- [ ] 아이콘 파일 생성 (192x192, 512x512)
- [ ] `service-worker.js` 포함됨
- [ ] HTTPS로 배포 (GitHub Pages, Vercel 등은 자동)
- [ ] 모바일에서 테스트

## 🔍 PWA 테스트

### Chrome DevTools
1. F12 → Application 탭
2. Manifest 확인
3. Service Workers 확인
4. Lighthouse 실행 (PWA 점수 확인)

### 온라인 테스트
- https://web.dev/measure/

## 📊 추천 배포 서비스 비교

| 서비스 | 난이도 | 속도 | 무료 플랜 | 커스텀 도메인 |
|--------|--------|------|-----------|---------------|
| **Vercel** | ⭐ | ⚡⚡⚡ | 무제한 | ✅ |
| **Netlify** | ⭐ | ⚡⚡⚡ | 100GB/월 | ✅ |
| **GitHub Pages** | ⭐⭐ | ⚡⚡ | 1GB | ✅ |
| **Firebase** | ⭐⭐⭐ | ⚡⚡⚡ | 10GB/월 | ✅ |

**추천:** Vercel (가장 쉽고 빠름)

## 🚀 빠른 배포 (Vercel)

```bash
# 1. 프로젝트 빌드
npm run build

# 2. Vercel 설치 (최초 1회)
npm install -g vercel

# 3. 배포
vercel

# 끝!
```

**또는 GitHub 연동:**
1. GitHub에 푸시
2. Vercel에서 Import
3. 자동 배포 완료!

이후 `git push`만 하면 자동으로 배포됩니다! 🎉

## 💡 팁

### 커스텀 도메인 사용
Vercel/Netlify에서 무료로 커스텀 도메인 연결 가능:
- `flaggame.com` 같은 도메인 구매
- 배포 서비스에서 도메인 연결
- DNS 설정 (자동 안내)

### 업데이트
코드 수정 후:
```bash
git add .
git commit -m "Update"
git push
```
→ 자동 재배포!

## 🆘 문제 해결

### Service Worker 에러
```bash
# 캐시 삭제
개발자 도구 → Application → Clear storage
```

### 빌드 에러
```bash
rm -rf node_modules build
npm install
npm run build
```

Good Luck! 🌟
