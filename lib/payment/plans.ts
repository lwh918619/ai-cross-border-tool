import { MembershipPlanId } from "@/lib/types";

/**
 * 会员价格配置
 */
export const PLAN_PRICES: Record<MembershipPlanId, number> = {
  free: 0,
  monthly: 149,
  quarterly: 399,
  yearly: 1299
};

/**
 * 会员时长（月）
 */
export const PLAN_DURATIONS: Record<MembershipPlanId, number> = {
  free: 0,
  monthly: 1,
  quarterly: 3,
  yearly: 12
};

/**
 * 计算会员到期时间
 */
export function calcExpireAt(plan: MembershipPlanId, now = new Date()): string | null {
  if (plan === "free") return null;
  const expire = new Date(now);
  expire.setMonth(expire.getMonth() + PLAN_DURATIONS[plan]);
  return expire.toISOString();
}





