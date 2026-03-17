/**
 * 订单与支付相关类型定义
 */
export type PayChannel = "wechat" | "alipay";
export type PayProvider = "hupijiao" | "paidun";

export type MembershipPlanId = "free" | "monthly" | "quarterly" | "yearly";

export type OrderStatus = "pending" | "paid" | "failed" | "expired";

export type OrderRecord = {
  id: string;
  userId: string;
  plan: MembershipPlanId;
  amount: number;
  channel: PayChannel;
  provider: PayProvider;
  status: OrderStatus;
  createdAt: string;
  paidAt?: string | null;
  expireAt?: string | null;
  payUrl?: string | null;
};

export type CreateOrderRequest = {
  userId: string;
  plan: MembershipPlanId;
  channel: PayChannel;
  provider: PayProvider;
};

export type CreateOrderResponse = {
  success: boolean;
  message: string;
  data?: {
    orderId: string;
    payUrl: string;
    amount: number;
  };
};

export type QueryOrderResponse = {
  success: boolean;
  message: string;
  data?: {
    order: OrderRecord;
    membership: {
      plan: MembershipPlanId;
      expireAt: string | null;
      remainingToday: number;
    };
  };
};





