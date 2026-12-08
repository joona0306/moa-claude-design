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
