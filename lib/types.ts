export type Platform = "tiktok" | "shopee" | "lazada";
export type Language = "zh" | "en" | "th" | "vi" | "id" | "ms";

export type MembershipPlanId = "free" | "monthly" | "quarterly" | "yearly";

/**
 * 用户信息类型
 * - membershipExpireAt: 会员到期时间（ISO 字符串）
 * - remainingToday: 当日剩余次数（前端展示用）
 */
export type UserProfile = {
  id: string;
  name: string;
  email: string;
  membership: MembershipPlanId;
  membershipExpireAt?: string | null;
  remainingToday?: number;
};

export type FeatureKey =
  | "title"
  | "detail"
  | "customerService"
  | "translate"
  | "competitor";

export type FeatureConfig = {
  key: FeatureKey;
  title: string;
  description: string;
  isPaid: boolean;
};

export type MembershipPermission = {
  canUsePaidFeatures: boolean;
  monthlyQuota: number;
};

export type MembershipPlan = {
  id: MembershipPlanId;
  name: string;
  priceLabel: string;
  permissions: MembershipPermission;
};

export type AiRequestBase = {
  platform: Platform;
  language: Language;
  input: string;
};

export type AiResponse = {
  success: boolean;
  message: string;
  data?: {
    output: string;
    usage: number;
  };
};





