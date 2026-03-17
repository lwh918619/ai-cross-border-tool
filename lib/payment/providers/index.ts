import axios from "axios";
import { PLAN_PRICES } from "./plans";
import { CreateOrderRequest, OrderRecord, PayProvider } from "./types";

export type ProviderConfig = {
  baseUrl: string;
  appId: string;
  appSecret: string;
  notifyUrl: string;
  returnUrl: string;
};

/**
 * 支付服务商统一接口
 */
export interface PayProviderAdapter {
  createOrder(order: OrderRecord, config: ProviderConfig): Promise<string>;
}

/**
 * 虎皮椒支付适配器（H5）
 */
export class HupijiaoAdapter implements PayProviderAdapter {
  async createOrder(order: OrderRecord, config: ProviderConfig): Promise<string> {
    // 真实接口可在此替换为虎皮椒的下单 API
    // 这里返回模拟支付 URL
    return `${config.returnUrl}?orderId=${order.id}&amount=${PLAN_PRICES[order.plan]}`;
  }
}

/**
 * 派盾支付适配器（H5）
 */
export class PaidunAdapter implements PayProviderAdapter {
  async createOrder(order: OrderRecord, config: ProviderConfig): Promise<string> {
    // 真实接口可在此替换为派盾的下单 API
    return `${config.returnUrl}?orderId=${order.id}&amount=${PLAN_PRICES[order.plan]}`;
  }
}

/**
 * 获取支付服务商适配器
 */
export function getProviderAdapter(provider: PayProvider): PayProviderAdapter {
  return provider === "hupijiao" ? new HupijiaoAdapter() : new PaidunAdapter();
}





