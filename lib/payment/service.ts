import { calcExpireAt, PLAN_PRICES } from "./plans";
import { getProviderAdapter } from "./providers";
import { OrderRecord } from "./types";
import { updateOrder } from "./storage";
import { v4 as uuidv4 } from "uuid";

/**
 * 创建订单并返回支付链接
 */
export async function createOrderRecord(
  userId: string,
  plan: OrderRecord["plan"],
  channel: OrderRecord["channel"],
  provider: OrderRecord["provider"],
  config: {
    baseUrl: string;
    appId: string;
    appSecret: string;
    notifyUrl: string;
    returnUrl: string;
  }
): Promise<OrderRecord> {
  const order: OrderRecord = {
    id: uuidv4(),
    userId,
    plan,
    amount: PLAN_PRICES[plan],
    channel,
    provider,
    status: "pending",
    createdAt: new Date().toISOString(),
    paidAt: null,
    expireAt: null,
    payUrl: null
  };

  const adapter = getProviderAdapter(provider);
  const payUrl = await adapter.createOrder(order, config);

  order.payUrl = payUrl;
  await updateOrder(order);
  return order;
}

/**
 * 支付成功后更新订单
 */
export async function markOrderPaid(order: OrderRecord): Promise<OrderRecord> {
  const updated: OrderRecord = {
    ...order,
    status: "paid",
    paidAt: new Date().toISOString(),
    expireAt: calcExpireAt(order.plan)
  };
  await updateOrder(updated);
  return updated;
}





