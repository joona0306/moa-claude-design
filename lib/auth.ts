import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins";
import { db } from "@/db";
import { SIGNUP_OPEN } from "@/lib/signup-open";
import * as schema from "@/db/schema";
import { serverEnv } from "@/lib/env";
import { APIError, createAuthMiddleware } from "better-auth/api";

// 함께 쓰는 더미 계정을 남이 빼앗거나 망가뜨릴 수 있는 Better Auth 경로
const ACCOUNT_CHANGE_PATHS = new Set([
  "/change-password",
  "/change-email",
  "/update-user",
  "/delete-user",
  "/delete-user/callback",
  "/request-password-reset",
  "/reset-password",
  "/send-verification-email",
  "/verify-email",
  "/update-session",
  "/revoke-session",
  "/revoke-sessions",
  "/revoke-other-sessions",
  "/unlink-account",
  "/link-social",
]);

// 로그인 설정. 6주차에는 "인증에 필요한 표"를 만들기 위해 설정만 두고, 회원가입·로그인 화면은 7주차에 만든다.
export const auth = betterAuth({
  secret: serverEnv().BETTER_AUTH_SECRET,
  baseURL: serverEnv().BETTER_AUTH_URL,

  // 사용자·세션 정보를 우리 DB에 Drizzle을 통해 저장한다
  database: drizzleAdapter(db, { provider: "pg", schema }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    // 배포 환경에서는 가입을 닫는다 (/api/auth/sign-up 으로 직접 보내는 요청까지 막힌다) — lib/signup-open.ts
    disableSignUp: !SIGNUP_OPEN,
  },

  // 배포 환경에서는 더미 계정을 여럿이 함께 쓰므로, 비밀번호·이메일·프로필을 바꾸거나 세션을 끊는 요청을 받지 않는다
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (!SIGNUP_OPEN && ACCOUNT_CHANGE_PATHS.has(ctx.path)) {
        throw new APIError("FORBIDDEN", { message: "이 데모에서는 계정 정보를 바꿀 수 없어요" });
      }
    }),
  },

  user: {
    additionalFields: {
      // 역할: 일반 사용자(user) 또는 관리자(admin). 가입할 때 스스로 정할 수 없다 (input: false)
      role: { type: "string", required: true, defaultValue: "user", input: false },
    },
  },

  plugins: [
    // 사용자 이름(닉네임) 칸 추가 — 창작자 이름으로 보여준다
    username({
      minUsernameLength: 3,
      maxUsernameLength: 20,
      validationOrder: { username: "post-normalization" },
      usernameValidator: (name) => /^[a-z0-9_]+$/.test(name),
    }),
    // 서버 액션에서 로그인할 때 쿠키를 자동으로 심어준다 (항상 마지막에 둘 것)
    nextCookies(),
  ],
});
