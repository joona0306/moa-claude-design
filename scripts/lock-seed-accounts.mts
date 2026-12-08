// 예시 계정 비밀번호 바꾸기:  NEW_SEED_PASSWORD=새비밀번호 npm run db:lock-seed
// 관리자(role=admin)는 빼고 바꾸기:  EXCEPT_ADMIN=1 NEW_SEED_PASSWORD=새비밀번호 npm run db:lock-seed
//   (README 에 후원자·창작자 계정 비밀번호를 공개할 때 쓴다. 관리자 비밀번호는 그대로 둔다)
//
// 왜: scripts/seed.mts 의 예시 계정 비밀번호(moa-dev-1234)는 코드에 적혀 있어 누구나 볼 수 있다.
//     개발 DB(tumblbug_dev)를 공개 배포 주소에 연결하면, 그 비밀번호로 누구나 관리자·창작자로 로그인할 수 있다.
//     → 예시 계정(@seed.moa.test)과 흐름 테스트 계정(@e2e.moa.test)의 비밀번호를 새 값으로 바꾸고, 열려 있던 로그인을 모두 끊는다.
//     데이터(프로젝트·후원·찜)는 그대로 둔다. 시드를 다시 돌리면(npm run db:seed) 비밀번호가 moa-dev-1234 로 돌아가니 그때 다시 실행한다.
// ⚠️ 안전장치: DB 이름이 _dev 또는 _test 로 끝날 때만 실행한다

import { existsSync } from "node:fs";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const NEW_PASSWORD = process.env.NEW_SEED_PASSWORD ?? "";
const EXCEPT_ADMIN = process.env.EXCEPT_ADMIN === "1";
if (NEW_PASSWORD.length < 12) {
  console.error("[lock-seed] NEW_SEED_PASSWORD 에 12자 이상의 새 비밀번호를 넣어 실행해 주세요 (코드·저장소에는 적지 않는다)");
  process.exit(1);
}
if (NEW_PASSWORD === "moa-dev-1234") {
  console.error("[lock-seed] 새 비밀번호가 원래 공개된 비밀번호와 같습니다");
  process.exit(1);
}

const dbName = new URL(process.env.DATABASE_URL ?? "").pathname.slice(1);
if (!/_(dev|test)$/.test(dbName)) {
  console.error(`[lock-seed] DB 이름이 "${dbName}" 입니다. _dev 또는 _test 로 끝나는 DB에서만 실행합니다.`);
  process.exit(1);
}

const { and, eq, inArray, like, ne, or } = await import("drizzle-orm");
const { db } = await import("@/db");
const { account, session, user } = await import("@/db/schema");
const { auth } = await import("@/lib/auth");

const targets = await db
  .select({ id: user.id })
  .from(user)
  .where(
    and(
      or(like(user.email, "%@seed.moa.test"), like(user.email, "%@e2e.moa.test")),
      EXCEPT_ADMIN ? ne(user.role, "admin") : undefined,
    ),
  );
const ids = targets.map((t) => t.id);
if (ids.length === 0) {
  console.log("[lock-seed] 바꿀 계정이 없습니다");
  process.exit(0);
}

// 가입할 때와 같은 방식(Better Auth 설정의 해시 함수)으로 저장한다 → 로그인 화면에서 그대로 확인된다
const hash = await (await auth.$context).password.hash(NEW_PASSWORD);

const changed = await db
  .update(account)
  .set({ password: hash, updatedAt: new Date() })
  .where(and(inArray(account.userId, ids), eq(account.providerId, "credential")))
  .returning({ id: account.id });
const signedOut = await db.delete(session).where(inArray(session.userId, ids)).returning({ id: session.id });

console.log(`[lock-seed] DB "${dbName}"${EXCEPT_ADMIN ? " (관리자 제외)" : ""}: 계정 ${ids.length}개 중 비밀번호 ${changed.length}개를 바꾸고, 로그인 ${signedOut.length}개를 끊었습니다`);
process.exit(0);
