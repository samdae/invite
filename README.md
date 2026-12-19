# 모바일 청첩장 시안 모음 (이대훈 · 이세형)

빌드 과정 없이 바로 배포되는 순수 정적(HTML/CSS/JS) 모바일 청첩장 5종 세트입니다.

## 현재 배포 주소 (GitHub Pages)

- 비교 허브: https://samdae.github.io/invite/
- V1 Atelier Editorial: https://samdae.github.io/invite/v1/
- V2 Jardin Botanique: https://samdae.github.io/invite/v2/
- V3 Portra 35mm: https://samdae.github.io/invite/v3/
- V4 Seowon Hanji: https://samdae.github.io/invite/v4/
- V5 Nocturne Champagne: https://samdae.github.io/invite/v5/

## `invite.daehun.app` 커스텀 도메인 연결 (2단계)

`daehun.app` 네임서버가 Cloudflare에 있으므로 아래 두 단계만 완료하면 `https://invite.daehun.app/`로 바로 연결됩니다.

1. **Cloudflare DNS 레코드 추가** (`daehun.app` → DNS → Records)
   - Type: `CNAME`
   - Name: `invite`
   - Target: `samdae.github.io`
   - Proxy status: **DNS only (회색 구름)** 권장 (GitHub Pages HTTPS 인증서 자동 발급)
2. **GitHub Pages 커스텀 도메인 등록** (`samdae/invite` → Settings → Pages → Custom domain)
   - `invite.daehun.app` 입력 후 Save
   - DNS 검증 완료 후 **Enforce HTTPS** 체크

## 폴더 구조

```
invite-daehun/
├── .nojekyll               # GitHub Pages 정적 서빙 설정
├── index.html              # 시안 비교 허브
├── hub.css / hub.js
├── vercel.json             # Vercel 배포 시 캐시 헤더 설정
├── assets/images/          # 웨딩 사진 8장 + 카카오톡 OG 썸네일(og-cover.jpg)
├── shared/
│   ├── wedding-data.js     # ★ 이름·날짜·장소·계좌·연락처·갤러리 통합 수정 파일
│   ├── invite-core.css     # 공통 모달/라이트박스/스위처 스타일
│   └── invite-core.js      # D-Day·달력·지도·복사·방명록·RSVP·BGM 엔진
├── v1/                     # Atelier Editorial (아이보리 & 차콜 매거진)
├── v2/                     # Jardin Botanique (세이지 그린 & 아치 프레임)
├── v3/                     # Portra 35mm (아날로그 필름 & 컨택트 시트)
├── v4/                     # Seowon Hanji (모던 한옥 여백 & 세로쓰기)
└── v5/                     # Nocturne Champagne (다크 시네마틱 & 골드)
```

## 정보 수정 방법

1. **기본 정보 변경**: `shared/wedding-data.js`의 `groom`, `bride`, `event`, `venue`, `accounts`, `story`, `qna`, `schedule` 값을 수정합니다.
2. **사진 교체**: `assets/images/` 폴더의 파일명을 유지한 채 실제 사진으로 덮어쓰거나, `wedding-data.js`의 `gallery` 배열과 각 `v1~v5/index.html` 히어로 경로를 수정합니다.
3. **카카오톡 공유 썸네일**: `assets/images/og-cover.jpg` (1200×630)를 교체합니다.
4. **HTML 정적 본문 동기화**: 각 시안(`v1~v5/index.html`)의 인사말/성함/예식장 텍스트 및 `og:url`/`og:image`도 최종 확정 시 함께 업데이트하세요.

## 시안 전환 바 숨기기 (외부 공유용)

각 시안 URL 끝에 `?clean=1`을 붙이면 좌측 상단 `All | v1 | v2 | v3 | v4 | v5` 스위처 바가 자동으로 숨겨집니다.

- 예: `https://samdae.github.io/invite/v1/?clean=1`
- 도메인 연결 후: `https://invite.daehun.app/v1/?clean=1`
