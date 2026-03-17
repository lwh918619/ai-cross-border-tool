import { FeatureConfig, Language, MembershipPlan, Platform } from "./types";

export const PLATFORMS: { value: Platform; label: string }[] = [
  { value: "tiktok", label: "TikTok Shop" },
  { value: "shopee", label: "Shopee" },
  { value: "lazada", label: "Lazada" }
];

export const LANGUAGES: { value: Language; label: string }[] = [
  { value: "zh", label: "中文" },
  { value: "en", label: "英语" },
  { value: "th", label: "泰语" },
  { value: "vi", label: "越南语" },
  { value: "id", label: "印尼语" },
  { value: "ms", label: "马来语" }
];

export const FEATURES: FeatureConfig[] = [
  {
    key: "title",
    title: "AI 商品标题生成",
    description: "自动组合热词、类目词与平台关键词，兼顾搜索与转化。",
    isPaid: true
  },
  {
    key: "detail",
    title: "AI 商品详情页生成",
    description: "多段式详情结构，包含核心卖点、场景化话术、FAQ 与规格信息。",
    isPaid: true
  },
  {
    key: "customerService",
    title: "AI 多语言客服话术",
    description: "售前、售后、物流、退换货模板一键生成，保持语气一致。",
    isPaid: true
  },
  {
    key: "translate",
    title: "电商专用多语言翻译",
    description: "电商语境专用翻译模型，避免直译生硬，符合当地用语习惯。",
    isPaid: false
  },
  {
    key: "competitor",
    title: "AI 竞品卖点分析",
    description: "抓取竞品卖点与差异化优势，快速生成对比卖点清单。",
    isPaid: true
  }
];

// 说明：未提供“权限对照表”，这里做最小可运行假设；后续可直接修改。
export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "free",
    name: "免费版",
    priceLabel: "￥0",
    permissions: {
      canUsePaidFeatures: false,
      monthlyQuota: 20
    }
  },
  {
    id: "monthly",
    name: "月卡",
    priceLabel: "￥149/月",
    permissions: {
      canUsePaidFeatures: true,
      monthlyQuota: 500
    }
  },
  {
    id: "quarterly",
    name: "季卡",
    priceLabel: "￥399/季",
    permissions: {
      canUsePaidFeatures: true,
      monthlyQuota: 2000
    }
  },
  {
    id: "yearly",
    name: "年卡",
    priceLabel: "￥1299/年",
    permissions: {
      canUsePaidFeatures: true,
      monthlyQuota: 10000
    }
  }
];





