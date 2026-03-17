import { PayProvider } from "./types";

/**
 * 支付平台配置（从环境变量读取）
 */
export const PAY_CONFIG = {
  hupijiao: {
    baseUrl: process.env.HUPIJIAO_BASE_URL || "",
    appId: process.env.HUPIJIAO_APP_ID || "",
    appSecret: process.env.HUPIJIAO_APP_SECRET || "",
    notifyUrl: process.env.HUPIJIAO_NOTIFY_URL || "",
    returnUrl: process.env.HUPIJIAO_RETURN_URL || ""
  },
  paidun: {
    baseUrl: process.env.PAIDUN_BASE_URL || "",
    appId: process.env.PAIDUN_APP_ID || "",
    appSecret: process.env.PAIDUN_APP_SECRET || "",
    notifyUrl: process.env.PAIDUN_NOTIFY_URL || "",
    returnUrl: process.env.PAIDUN_RETURN_URL || ""
  }
} satisfies Record<PayProvider, {
  baseUrl: string;
  appId: string;
  appSecret: string;
  notifyUrl: string;
  returnUrl: string;
}>;





