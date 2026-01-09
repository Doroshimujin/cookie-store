# CookieMallow Store (Starter)

**목표**
- 인기메뉴 / 전체메뉴
- 상품 상세 + 옵션 선택
- 장바구니
- 체크아웃(주문 정보) + 결제 연동(토스페이먼츠 스켈레톤 포함)
- "폴더에 넣으면 반영" 구조: `public/products/<slug>/...` + `data/products/<slug>.json`

> 이 ZIP은 **코드 패키지**입니다. `node_modules`는 포함하지 않습니다.

## 0) 설치해야 할 것 (도서관/새 PC 기준)
1. **Chrome**(이미 있을 가능성 높음)
2. **Node.js LTS** (추천 20.x)
3. **VS Code**
4. (선택) **Git**

## 1) 실행
```bash
npm install
npm run dev
```
브라우저: http://localhost:3000

## 2) 상품(메뉴) 추가 방법 — 폴더 넣으면 반영
1) 이미지 폴더 생성:
- `public/products/<slug>/1.jpg`
- `public/products/<slug>/2.jpg`

2) 상품 JSON 추가:
- `data/products/<slug>.json`

예: `data/products/strawberry-choco.json`

3) 개발 서버가 켜져있으면 자동 반영(리로드).

## 3) 인기메뉴/전체메뉴
- `isFeatured: true` 인 상품은 메인(인기메뉴)에 노출

## 4) 결제(토스페이먼츠)
이 패키지는 **토스 결제 연동을 위한 API 라우트/환경변수 구조만 포함**합니다.
- 실제 결제는 토스 가맹점/심사/키 발급 후 적용됩니다.
- `app/checkout/page.tsx`에서 결제 버튼 동작을 교체하면 됩니다.

환경변수(예시)
- `TOSS_CLIENT_KEY=...`
- `TOSS_SECRET_KEY=...`

## 5) 배포(무료 HTTPS)
- Vercel(추천) / Cloudflare Pages 로 배포하면 **HTTPS 무료 자동**입니다.
- 정적 파일/Next 서버 기능(결제 API)을 쓰려면 Vercel이 편합니다.

## 6) 주문 저장
지금은 데모로 **브라우저 localStorage**에 저장됩니다.
정식 운영은 Supabase/DB로 저장하도록 확장하는 것을 권장합니다.
