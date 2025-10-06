# 🎊 모바일 청첩장 - 이준희 ♥ 김은정

원본 사이트: https://salondeletter.com/w/hg0lth2kao

## 📁 폴더 구조

```
wedding/
├── index.html          # 메인 HTML 파일
├── css/                # CSS 파일들
│   ├── xeicon.css
│   ├── reset.css
│   ├── user.css
│   ├── swiper-bundle.min.css
│   └── aos.css
├── js/                 # JavaScript 파일들
│   ├── webfont.js
│   ├── jquery-3.6.0.min.js
│   ├── swiper-bundle.min.js
│   ├── typewriter-effect.js
│   ├── textFit.min.js
│   ├── aos.js
│   ├── ui_common.js
│   ├── common.js
│   ├── wcslog.js
│   ├── dev.js
│   ├── index.js
│   └── kakao.min.js
├── img/                # 이미지 파일들
│   ├── main_img.jpg    # 메인 이미지
│   ├── gallery1.jpg ~ gallery6.jpg  # 갤러리 이미지들
│   ├── flower/         # 꽃 장식 이미지들
│   ├── logo/           # 로고 이미지
│   ├── bg/             # 배경 이미지들
│   └── _f/             # 기타 장식 이미지들
├── fonts/              # 폰트 파일들
│   ├── GowunDodum-Regular.css
│   └── NanumMyeongjo.woff
├── sound/              # 배경음악
│   └── 8.mp3
├── start_server.py     # 서버 실행 스크립트
└── README.md           # 이 파일
```

## 🚀 실행 방법

### 방법 1: Python 서버 사용 (권장)

```bash
# wedding 폴더로 이동
cd stock-diary/src/main/resources/wedding

# Python 서버 실행
python3 start_server.py
```

서버가 시작되면 자동으로 브라우저가 열리며, 다음 주소에서 접속할 수 있습니다:
- http://localhost:8080
- http://127.0.0.1:8080

### 방법 2: 직접 브라우저에서 열기

```bash
# wedding 폴더로 이동
cd stock-diary/src/main/resources/wedding

# 브라우저에서 index.html 파일을 직접 열기
open index.html  # macOS
# 또는
# start index.html  # Windows
# xdg-open index.html  # Linux
```

⚠️ **주의사항**: 일부 기능(배경음악, 일부 애니메이션 등)은 보안상 이유로 로컬 파일에서는 제한될 수 있습니다. 완전한 기능을 위해서는 HTTP 서버(방법 1)를 사용하는 것을 권장합니다.

## 🎯 주요 기능

- ✅ 반응형 모바일 디자인
- ✅ 갤러리 슬라이드
- ✅ 방명록 (원본 서버와 연결되지 않음)
- ✅ 오시는 길 (지도 API는 비활성화됨)
- ✅ 축의금 계좌 정보
- ✅ 배경음악
- ✅ 애니메이션 효과 (AOS, Typewriter)

## 🔧 수정된 부분

1. **외부 CDN 리소스** → 로컬 파일로 대체
2. **Google Fonts** → 로컬 폰트 파일 사용
3. **외부 API 호출** → 주석 처리 (Google Analytics, Naver Maps)
4. **이미지 경로** → 로컬 상대 경로로 변경
5. **JavaScript/CSS 경로** → 로컬 상대 경로로 변경

## 📱 모바일 최적화

이 청첩장은 모바일 환경에 최적화되어 있습니다. 데스크톱에서도 볼 수 있지만, 가장 좋은 경험을 위해서는 모바일 기기나 브라우저의 개발자 도구에서 모바일 모드로 확인하시기 바랍니다.

## 🎉 결혼식 정보

- **신랑**: 이준희
- **신부**: 김은정
- **날짜**: 2025년 9월 6일 토요일
- **시간**: 오전 11시 50분
- **장소**: 더빈컨벤션웨딩홀 3층 파티오하우스