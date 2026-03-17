import { NextRequest, NextResponse } from "next/server";
import { containsForbiddenWords } from "@/lib/ai/forbidden";
import { getDailyQuota } from "@/lib/models";
import { MembershipPlanId } from "@/lib/types";

/**
 * 统一请求体类型
 */
export type AiApiRequestBody = {
  input: string;
  language?: string;
  extra?: Record<string, unknown>;
};

/**
 * 统一响应类型
 */
export type AiApiResponse = {
  success: boolean;
  message: string;
  data?: {
    output: string;
    usage: number;
    remainingToday: number;
  };
};

/**
 * 从 Cookie 中读取会员类型
 */
export function getMembershipFromCookies(request: NextRequest): MembershipPlanId {
  const plan = request.cookies.get("acb_membership")?.value as MembershipPlanId;
  if (plan === "monthly" || plan === "quarterly" || plan === "yearly") return plan;
  return "free";
}

/**
 * 获取当天剩余次数，并在成功调用后扣减
 */
export function getAndConsumeDailyQuota(
  request: NextRequest,
  consumed: number
): { remainingToday: number; responseHeaders: Headers } {
  const today = new Date().toISOString().slice(0, 10);
  const storedDate = request.cookies.get("acb_daily_date")?.value;
  const storedRemaining = request.cookies.get("acb_daily_remaining")?.value;

  const membership = getMembershipFromCookies(request);
  const dailyQuota = getDailyQuota(membership);

  const currentRemaining =
    storedDate === today && storedRemaining
      ? Number(storedRemaining)
      : dailyQuota;

  const updatedRemaining = Math.max(0, currentRemaining - consumed);

  const headers = new Headers();
  headers.append("Set-Cookie", `acb_daily_date=${today}; Path=/`);
  headers.append(
    "Set-Cookie",
    `acb_daily_remaining=${updatedRemaining}; Path=/`
  );

  return { remainingToday: updatedRemaining, responseHeaders: headers };
}

/**
 * 校验请求体与违禁词
 */
export function validateInput(body: AiApiRequestBody): string | null {
  if (!body.input || !body.input.trim()) return "请输入内容";
  const hits = containsForbiddenWords(body.input);
  if (hits.length > 0) return `内容包含违禁词：${hits.join("、")}`;
  return null;
}

/**
 * 校验生成内容违禁词
 */
export function validateOutput(output: string): string | null {
  const hits = containsForbiddenWords(output);
  if (hits.length > 0) return `生成内容包含违禁词：${hits.join("、")}`;
  return null;
}

/**
 * 校验权限与次数
 */
export function checkPermission(request: NextRequest): string | null {
  const membership = getMembershipFromCookies(request);
  const today = new Date().toISOString().slice(0, 10);
  const storedDate = request.cookies.get("acb_daily_date")?.value;
  const storedRemaining = request.cookies.get("acb_daily_remaining")?.value;

  const dailyQuota = getDailyQuota(membership);
  const currentRemaining =
    storedDate === today && storedRemaining
      ? Number(storedRemaining)
      : dailyQuota;

  if (membership === "free" && currentRemaining <= 0) {
    return "免费次数已用完，请升级会员";
  }
  return null;
}

/**
 * 通用错误响应
 */
export function errorResponse(message: string, status = 400) {
  return NextResponse.json({ success: false, message } satisfies AiApiResponse, {
    status
  });
}





