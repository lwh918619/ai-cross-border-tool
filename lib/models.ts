import { MembershipPlanId } from "./types";

/**
 * 当前模型配置开关
 * - generation: 文案生成默认模型（GPT-5.2 或通义）
 * - translation: 翻译默认模型（DeepL）
 * - vision: 图片卖点提取模型（通义多模态）
 */
export const MODEL_SWITCH = {
  generation: (process.env.AI_GENERATION_MODEL || "gpt-5.2") as
    | "gpt-5.2"
    | "tongyi",
  translation: (process.env.AI_TRANSLATION_MODEL || "deepl") as
    | "deepl"
    | "gpt-5.2"
    | "tongyi",
  vision: (process.env.AI_VISION_MODEL || "tongyi-multimodal") as
    | "tongyi-multimodal"
    | "gpt-5.2"
};

/**
 * 各模型 API 配置
 */
export const MODEL_API_CONFIG = {
  gpt: {
    baseUrl: process.env.GPT_BASE_URL || "",
    apiKey: process.env.GPT_API_KEY || ""
  },
  tongyi: {
    baseUrl: process.env.TONGYI_BASE_URL || "",
    apiKey: process.env.TONGYI_API_KEY || ""
  },
  deepl: {
    baseUrl: process.env.DEEPL_BASE_URL || "",
    apiKey: process.env.DEEPL_API_KEY || ""
  }
};

/**
 * 会员每日使用次数（按月配额折算）
 * 注意：此处仅做 MVP 内存/本地化估算，方便先跑通流程
 */
export function getDailyQuota(plan: MembershipPlanId): number {
  const mapping: Record<MembershipPlanId, number> = {
    free: 20,
    monthly: 500,
    quarterly: 2000,
    yearly: 10000
  };
  return Math.max(1, Math.floor(mapping[plan] / 30));
}





