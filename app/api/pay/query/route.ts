import { NextRequest, NextResponse } from "next/server";
import { readOrders, updateOrder } from "@/lib/payment/storage";
import { getMembership } from "@/lib/payment/membershipStore";
import { QueryOrderResponse } from "@/lib/payment/types";

/**
 * 订单查询接口
 * - 用于支付完成后轮询或跳转查询
 */
export async function POST(request: NextRequest) {
  const body = (await request.json()) as { orderId: string; userId: string };
  if (!body.orderId || !body.userId) {
    return NextResponse.json(
      { success: false, message: "参数缺失" } satisfies QueryOrderResponse,
      { status: 400 }
    );
  }

  const orders = await readOrders();
  const order = orders.find((item) => item.id === body.orderId);
  if (!order) {
    return NextResponse.json(
      { success: false, message: "订单不存在" } satisfies QueryOrderResponse,
      { status: 404 }
    );
  }

  // 超时逻辑：30 分钟未支付自动过期
  if (order.status === "pending") {
    const created = new Date(order.createdAt).getTime();
    const now = Date.now();
    if (now - created > 30 * 60 * 1000) {
      order.status = "expired";
      await updateOrder(order);
    }
  }

  const membership = await getMembership(body.userId);

  return NextResponse.json({
    success: true,
    message: "OK",
    data: {
      order,
      membership: {
        plan: membership?.plan || "free",
        expireAt: membership?.expireAt || null,
        remainingToday: membership?.remainingToday || 0
      }
    }
  } satisfies QueryOrderResponse);
}





