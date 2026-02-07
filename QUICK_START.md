# ⚡ 빠른 시작 가이드 (PWA)

## 🎯 목표: 웹사이트로 배포하여 앱처럼 사용

### 준비 (5분)
1. Node.js 설치: https://nodejs.org
2. (선택) Vercel 계정: https://vercel.com

### 로컬 실행 (3분)

```bash
cd flag-shisen-sho-project
npm install
npm start
```
→ 브라우저에서 `http://localhost:3000` 열림

### 배포 (5분) - Vercel 추천 ⭐

#### 방법 1: Vercel (가장 쉬움)
```bash
npm install -g vercel
npm run build
vercel
```
→ 완료! URL 받음 (예: https://flag-game.vercel.app)

#### 방법 2: GitHub Pages
```bash
# GitHub에 푸시
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main

# gh-pages 설치 & 배포
npm install --save-dev gh-pages
npm run deploy
```
→ https://USERNAME.github.io/flag-shisen-sho

#### 방법 3: Netlify (드래그 앤 드롭)
```bash
npm run build
```
→ https://app.netlify.com/drop 에서 `build/` 폴더 드래그

### 📱 앱으로 설치

#### Android
1. Chrome에서 사이트 접속
2. "홈 화면에 추가" 클릭

#### iOS
1. Safari에서 사이트 접속
2. 공유 → "홈 화면에 추가"

### 🎨 아이콘 생성
`generate-pwa-icons.html` 열어서 다운로드
→ `public/` 폴더에 저장

---

## 📝 상세 가이드
- README.md: 프로젝트 전체 설명
- PWA_DEPLOY_GUIDE.md: 자세한 배포 방법

## 🆘 문제 발생시
```bash
rm -rf node_modules build
npm install
npm run build
```

Good Luck! 🚀

**PWA는 APK보다 쉽고 빠릅니다!**
- ✅ 빌드 1분
- ✅ 배포 무료
- ✅ 자동 업데이트
- ✅ iOS/Android 동시 지원
