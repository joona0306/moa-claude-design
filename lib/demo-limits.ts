import type { Db } from "@/db";
import { headers } from "next/headers";
import { clientIp, consumeRateLimit } from "@/lib/rate-limit";

// 배포 주소(무료 DB)를 지키는 장치 ② — ①(회원가입 닫기)은 lib/signup-open.ts
//
// 쓰기 요청 수 제한 (계정 + 접속 IP 기준: 더미 계정을 여럿이 함께 써도 한 사람이 남의 몫까지 다 쓰지 못하게) — 사람이 화면을 확인하기에는 넉넉하고, 자동 프로그램은 금방 막히는 양
export const WRITE_LIMITS = {
  projectCreate: { limit: 3, windowSeconds: 24 * 60 * 60, message: "프로젝트는 하루에 3개까지 만들 수 있어요" },
  rewardWrite: { limit: 20, windowSeconds: 24 * 60 * 60, message: "리워드는 하루에 20번까지 추가·수정할 수 있어요" },
  fundingStart: { limit: 20, windowSeconds: 60 * 60, message: "후원은 한 시간에 20번까지 시작할 수 있어요. 잠시 후 다시 시도해 주세요" },
} as const;

// 계정 하나를 여럿이 함께 쓸 때, 모두 합친 상한 = 한 사람 한도 × 이 값
const ACCOUNT_CAP_TIMES = 5;

// 한도 안이면 null, 넘었으면 사용자에게 보여 줄 문장을 돌려준다
export async function checkWriteLimit(db: Db, kind: keyof typeof WRITE_LIMITS, userId: string): Promise<string | null> {
  const rule = WRITE_LIMITS[kind];
  const ip = clientIp(await headers());
  const mine = await consumeRateLimit(db, `write:${kind}:${userId}:${ip}`, rule.limit, rule.windowSeconds);
  if (!mine.allowed) return rule.message;
  // IP 머리말은 요청하는 쪽이 꾸며 보낼 수 있으므로, IP와 관계없는 계정 전체 상한(한도의 5배)도 함께 둔다
  const account = await consumeRateLimit(db, `write:${kind}:${userId}`, rule.limit * ACCOUNT_CAP_TIMES, rule.windowSeconds);
  return account.allowed ? null : "이 더미 계정을 함께 쓰는 사람들의 사용량이 다 찼어요. 나중에 다시 하거나 다른 더미 계정으로 시도해 주세요";
}
