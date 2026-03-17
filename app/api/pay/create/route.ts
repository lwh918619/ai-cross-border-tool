import { NextRequest, NextResponse } from "next/server";
import { createOrderRecord } from "@/lib/payment/service";
import { PAY_CONFIG } from "@/lib/payment/config";
import { PLAN_PRICES } from "@/lib/payment/plans";
import { CreateOrderRequest, CreateOrderResponse } from "@/lib/payment/types";

/**
 * 创建订单接口
 * - 用户选择套餐后调用
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CreateOrderRequest;
    if (!body.userId || !body.plan || !body.channel || !body.provider) {
      return NextResponse.json(
        { success: false, message: "参数缺失" } satisfies CreateOrderResponse,
        { status: 400 }
      );
    }

    if (body.plan === "free") {
      return NextResponse.json(
        { success: false, message: "免费套餐无需支付" } satisfies CreateOrderResponse,
        { status: 400 }
      );
    }

    const config = PAY_CONFIG[body.provider];
    if (!config.appId || !config.appSecret || !config.notifyUrl || !config.returnUrl) {
      return NextResponse.json(
        { success: false, message: "支付配置不完整" } satisfies CreateOrderResponse,
        { status: 500 }
      );
    }

    const order = await createOrderRecord(
      body.userId,
      body.plan,
      body.channel,
      body.provider,
      {
        baseUrl: config.baseUrl,
        appId: config.appId,
        appSecret: config.appSecret,
        notifyUrl: config.notifyUrl,
        returnUrl: config.returnUrl
      }
    );

    return NextResponse.json({
      success: true,
      message: "OK",
      data: {
        orderId: order.id,
        payUrl: order.payUrl || "",
        amount: PLAN_PRICES[order.plan]
      }
    } satisfies CreateOrderResponse);
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "创建订单失败，请稍后重试" } satisfies CreateOrderResponse,
      { status: 500 }
    );
  }
}





