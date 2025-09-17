# 현금 흐름 추적기 (Monthly Cash Flow Tracker)

월간 현금 흐름을 체계적으로 관리하는 웹 애플리케이션입니다.

## 🚀 기능

### 핵심 기능
- **수입/지출 추적**: 금융 거래를 기록하고 카테고리별로 분류
- **월간 리포트**: 현금 흐름 패턴과 트렌드 시각화
- **카테고리 관리**: 사용자 정의 카테고리로 거래 정리
- **데이터 가져오기/내보내기**: CSV 및 Excel 파일 지원
- **실시간 동기화**: 여러 기기에서 실시간 데이터 동기화

### 사용자 경험
- **반응형 디자인**: 데스크톱, 태블릿, 모바일 기기 최적화
- **직관적인 인터페이스**: 깔끔하고 사용자 친화적인 디자인
- **빠른 성능**: 최적화된 로딩 및 상호작용 속도
- **접근성**: WCAG 2.1 AA 준수

## 🛠 기술 스택

### 프론트엔드
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Charts**: Chart.js
- **Testing**: React Testing Library + Jest

### 백엔드
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **API**: Supabase REST API
- **Real-time**: Supabase Realtime subscriptions

### 개발 도구
- **Code Quality**: ESLint, Prettier
- **Testing**: Playwright for E2E testing
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel

## 📁 프로젝트 구조

```
src/
├── app/                 # Next.js App Router 페이지
│   ├── auth/           # 인증 관련 페이지
│   └── dashboard/      # 대시보드
├── components/         # 재사용 가능한 컴포넌트
│   ├── ui/            # 기본 UI 컴포넌트
│   ├── layout/        # 레이아웃 컴포넌트
│   ├── forms/         # 폼 컴포넌트
│   └── charts/        # 차트 컴포넌트
├── lib/               # 라이브러리 설정
│   └── supabase/      # Supabase 클라이언트
├── hooks/             # 커스텀 React 훅
├── stores/            # Zustand 스토어
├── types/             # TypeScript 타입 정의
└── utils/             # 유틸리티 함수
```

## 🚀 시작하기

### 환경 설정
```bash
# 의존성 설치
npm install

# 환경 변수 설정
cp .env.example .env.local
# Supabase 자격 증명을 .env.local에 추가
```

### 개발 서버 실행
```bash
npm run dev
```

### 빌드 및 배포
```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 시작
npm run start

# Vercel로 배포
vercel --prod
```

### 테스트 실행
```bash
# 단위 테스트
npm run test

# E2E 테스트
npm run test:e2e

# 린팅
npm run lint

# 타입 체크
npm run type-check
```

## 📊 데이터베이스 스키마

현금 흐름 추적을 위한 주요 테이블:

- `cash_flow_users`: 사용자 프로필 정보
- `cash_flow_categories`: 수입/지출 카테고리
- `cash_flow_transactions`: 거래 내역
- `cash_flow_budgets`: 예산 설정

모든 테이블은 `cash_flow_` 접두사를 사용하여 기존 테이블과의 충돌을 방지합니다.

## 🔒 보안

- Row Level Security (RLS) 정책으로 데이터 보안
- 사용자별 데이터 격리
- JWT 기반 인증
- 환경 변수를 통한 민감 정보 관리

## 🤝 기여

1. 기존 코드 스타일과 규칙을 따르세요
2. 새로운 기능에 대한 테스트를 작성하세요
3. 한국어로 의미 있는 커밋 메시지를 사용하세요
4. 접근성 규정 (WCAG 2.1 AA)을 준수하세요

## 📄 라이선스

MIT License - 자세한 내용은 LICENSE 파일을 참조하세요.