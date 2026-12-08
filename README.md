# 모아 — 크라우드펀딩 서비스

창작자가 프로젝트를 올리고, 후원자가 리워드를 골라 후원하는 크라우드펀딩 서비스입니다.
결제는 토스페이먼츠 **테스트 모드**라 실제로 돈이 나가지 않습니다.

- 기술: Next.js · Neon(PostgreSQL) · Drizzle ORM · Better Auth · Vercel
- 데이터: 동작 확인용 더미 데이터가 든 Neon DB(`tumblbug_dev`)를 씁니다.
- 리뉴얼 전 코드는 태그 `before` 에 있습니다.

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

## 더미 계정 비밀번호
더미 데이터를 만드는 `scripts/seed.mts` 의 비밀번호는 코드에 공개돼 있습니다.
배포 주소에서 아무나 로그인하지 못하게, 배포 전에 비밀번호를 바꿉니다 (데이터는 그대로).
```bash
NEW_SEED_PASSWORD=새비밀번호 npm run db:lock-seed
```
`npm run db:seed` 로 더미 데이터를 다시 만들면 비밀번호가 원래대로 돌아가니, 그때 다시 실행합니다.
