// 배포 주소(무료 DB)를 지키는 장치 ① — ②(쓰기 요청 수 제한)는 lib/demo-limits.ts
//
// 회원가입: 배포 환경(next build → next start, Vercel)에서는 닫는다 → 더미 계정만 로그인해 쓸 수 있다
// 내 컴퓨터(npm run dev)와 더미 데이터 스크립트(npm run db:seed)에서는 열려 있다
// 화면(브라우저)에서도 읽으므로 서버 전용 코드를 불러오지 않는다
export const SIGNUP_OPEN = process.env.NODE_ENV !== "production";
