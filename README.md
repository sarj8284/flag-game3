# 🌍 국기 사천성 (Flag Shisen-Sho)

전세계 50개 국가의 국기로 즐기는 사천성 퍼즐 게임! (PWA)

## 🎮 게임 특징

- ✨ 10×10 게임판 (100개 타일)
- 🎨 50개 국가 국기 (CSS 그라데이션)
- 🎵 매칭 성공 시 박수 소리 효과
- ✨ 선 그리기 애니메이션
- 💡 무제한 힌트 기능
- 🔀 무제한 섞기 기능
- 🌐 외곽 경로 연결 가능
- 💾 게임 자동 저장/불러오기
- 🏆 TOP 3 최고 기록 저장
- 📱 PWA - 앱처럼 설치 가능!

## 🌐 PWA 특징

- ✅ 앱스토어 없이 설치 가능
- ✅ 오프라인에서도 플레이 가능
- ✅ 홈 화면에 추가하여 앱처럼 사용
- ✅ iOS, Android 모두 지원
- ✅ 자동 업데이트

## 📦 설치 및 실행

### 로컬 개발

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm start
```

브라우저에서 `http://localhost:3000` 열기

### 프로덕션 빌드

```bash
npm run build
```

→ `build/` 폴더에 최적화된 파일 생성

### 로컬에서 PWA 테스트

```bash
npm run build
npm run serve
```

→ `http://localhost:3000`에서 PWA 기능 테스트

## 🚀 배포 (추천: Vercel)

### 방법 1: Vercel (가장 쉬움)

```bash
npm install -g vercel
vercel
```

### 방법 2: GitHub Pages

```bash
npm install --save-dev gh-pages
npm run deploy
```

### 방법 3: Netlify

드래그 앤 드롭: https://app.netlify.com/drop

**자세한 배포 가이드:** [PWA_DEPLOY_GUIDE.md](PWA_DEPLOY_GUIDE.md)

## 📱 사용자 설치 방법

### Android
1. Chrome에서 웹사이트 접속
2. "홈 화면에 추가" 클릭

### iOS
1. Safari에서 웹사이트 접속
2. 공유 → "홈 화면에 추가"

### PC
1. Chrome에서 웹사이트 접속
2. 주소창 오른쪽 설치 아이콘 클릭

## 🎯 게임 방법

1. 같은 국기 2개를 선택하여 매칭
2. 경로는 최대 2번까지 꺾기 가능
3. 게임판 외곽(가장자리)을 통해서도 연결 가능
4. 💡 힌트와 🔀 섞기는 무제한 사용 가능 (사용 횟수 기록됨)
5. 모든 타일을 제거하면 승리!

## 🛠️ 기술 스택

- **Frontend**: React 18
- **UI Components**: Lucide React
- **Styling**: Tailwind CSS
- **PWA**: Service Worker, Web Manifest
- **Storage**: localStorage
- **Audio**: Web Audio API

## 📂 프로젝트 구조

```
flag-shisen-sho/
├── public/
│   ├── index.html
│   ├── manifest.json        # PWA 설정
│   ├── service-worker.js    # 오프라인 지원
│   ├── icon-192.png         # PWA 아이콘
│   └── icon-512.png
├── src/
│   ├── App.jsx              # 메인 게임
│   ├── index.js
│   └── index.css
├── generate-pwa-icons.html  # 아이콘 생성기
├── package.json
├── README.md
└── PWA_DEPLOY_GUIDE.md      # 배포 가이드
```

## 🎨 아이콘 생성

`generate-pwa-icons.html`을 브라우저에서 열어 아이콘 다운로드:
- 192x192 아이콘
- 512x512 아이콘

→ `public/` 폴더에 저장

## 🌟 라이브 데모

배포 후 여기에 링크 추가:
- Vercel: `https://your-app.vercel.app`
- GitHub Pages: `https://username.github.io/flag-shisen-sho`

## 🔧 문제 해결

### Service Worker 에러
개발자 도구 → Application → Clear storage

### 빌드 에러
```bash
rm -rf node_modules build
npm install
npm run build
```

## 📄 라이선스

MIT License

## 👨‍💻 개발자

Your Name

## 🌟 기여

이슈와 PR은 언제나 환영합니다!

---

Made with ❤️ using React
Powered by PWA Technology

