# 모아 — 크라우드펀딩 서비스

창작자가 프로젝트를 올리고, 후원자가 리워드를 골라 후원하는 크라우드펀딩 서비스입니다.
결제는 토스페이먼츠 **테스트 모드**라 실제로 돈이 나가지 않습니다.

- 기술: Next.js · Neon(PostgreSQL) · Drizzle ORM · Better Auth · Vercel
- 데이터: 동작 확인용 더미 데이터가 든 Neon DB(`tumblbug_dev`)를 씁니다.
- 리뉴얼 전 코드는 태그 `before` 에 있습니다.

## 배포 주소에서 둘러보기
https://moa-claude-design.vercel.app

회원가입은 닫혀 있습니다. 아래 더미 계정으로 로그인해 주세요.
비밀번호는 모두 `moa-demo-2026!` 입니다.

| 역할 | 이메일 |
| --- | --- |
| 후원자 | `supporter_kim@seed.moa.test`, `supporter_lee@seed.moa.test`, `supporter_park@seed.moa.test` |
| 창작자 | `ohneul_workshop@seed.moa.test`, `heuk_bul@seed.moa.test`, `golmok_photo@seed.moa.test`, `slow_traveler@seed.moa.test`, `band_3am@seed.moa.test`, `green_hand@seed.moa.test` |

- 후원자: 프로젝트 목록 → 상세 → 찜 → 리워드 골라 후원 → 마이페이지(내 후원·내 찜)
- 창작자: 프로젝트 올리기 → 리워드 추가·수정 → 스튜디오(모금 현황·후원자)
- 여럿이 함께 쓰는 계정이라 비밀번호·프로필은 바꿀 수 없고, 프로젝트 만들기·리워드 수정·후원은 하루(후원은 한 시간) 횟수가 정해져 있습니다.

## 디자인 리뉴얼
- [brand.md](brand.md): 모아가 어떤 서비스이고 어떤 말투·느낌으로 보일지 정한 문서
- [DESIGN.md](DESIGN.md): brand.md를 색·글자·간격·컴포넌트 규칙으로 옮긴 문서 (텀블벅 DESIGN.md는 섹션 구성만 참고)
- [Claude Design 요청 문구](design-assets/claude-design-prompts.md)

| 바뀐 것 | 전 | 후 |
| --- | --- | --- |
| 버튼·입력칸·수량 칸·머리말 메뉴 모서리 | 6px | 12px |
| 일반 링크 | 빨간 글자 | 본문 색 + 밑줄 (빨강은 달성률·후원하기에만) |
| 상세 화면 아래 | 없음 | "이런 프로젝트도 있어요" 3개 (같은 카테고리 먼저) |
| 상세 화면 찜 옆 | 없음 | 공유 단추 (휴대폰은 기기 공유 창, 컴퓨터는 링크 복사) |
| 카드 제목 | 두 줄까지 | 한 줄 말줄임 (진행 막대가 카드마다 같은 높이) |
| 푸터 | 내용이 짧은 화면에서 가운데로 올라옴 | 항상 화면 맨 아래 |

| | 전 | 후 |
| --- | --- | --- |
| 메인 | ![메인 전](design-assets/before/home-desktop.jpg) | ![메인 후](design-assets/after/home-desktop.jpg) |
| 상세 | ![상세 전](design-assets/before/detail-desktop.jpg) | ![상세 후](design-assets/after/detail-desktop.jpg) |

| 상세 아래 (컴퓨터) | 상세 아래 (휴대폰) |
| --- | --- |
| ![이런 프로젝트도 있어요 컴퓨터](design-assets/after/detail-similar-desktop.jpg) | ![이런 프로젝트도 있어요 휴대폰](design-assets/after/detail-similar-mobile.jpg) |

## 내 컴퓨터에서 실행
```bash
npm install
cp .env.example .env.local   # 값 채우기 (설명은 파일 안에)
npm run dev                  # http://localhost:3000
```

## 배포 (Vercel)
1. Vercel → Add New → Project → 이 저장소 Import
2. Environment Variables 에 `.env.example` 의 값을 넣는다 (`BETTER_AUTH_URL` 은 Production 에만, 배포 주소로)
3. Storage → Blob 을 만들어 프로젝트에 연결한다
4. Deploy. 이후에는 `main` 에 push 하면 자동으로 배포된다
