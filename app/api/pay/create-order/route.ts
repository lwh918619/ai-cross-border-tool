import { NextRequest, NextResponse } from "next/server";
import { createOrderRecord } from "@/lib/payment/service";
import { PAY_CONFIG } from "@/lib/payment/config";
import { MembershipPlanId, PayChannel, PayProvider } from "@/lib/payment/types";

/**
 * 兼容旧接口：创建订单
 * - 前端只传 memberLevel + payMethod
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      memberLevel?: MembershipPlanId;
      payMethod?: PayChannel;
      userId?: string;
      provider?: PayProvider;
    };

    if (!body.memberLevel || !body.payMethod) {
      return NextResponse.json({ code: 1, message: "参数缺失" }, { status: 400 });
    }

    const plan = body.memberLevel;
    if (plan === "free") {
      return NextResponse.json({ code: 1, message: "免费套餐无需支付" }, { status: 400 });
    }

    // 兼容前端未传 userId 的情况，使用默认用户
    const userId = body.userId || "guest-user";
    const provider: PayProvider = body.provider || "hupijiao";
    const channel: PayChannel = body.payMethod;

    const config = PAY_CONFIG[provider];
    if (!config.appId || !config.appSecret || !config.notifyUrl || !config.returnUrl) {
      return NextResponse.json({ code: 1, message: "支付配置不完整" }, { status: 500 });
    }

    const order = await createOrderRecord(userId, plan, channel, provider, {
      baseUrl: config.baseUrl,
      appId: config.appId,
      appSecret: config.appSecret,
      notifyUrl: config.notifyUrl,
      returnUrl: config.returnUrl
    });

    return NextResponse.json({
      code: 0,
      message: "OK",
      data: {
        orderId: order.id,
        payUrl: order.payUrl || ""
      }
    });
  } catch (error) {
    return NextResponse.json(
      { code: 1, message: "创建订单失败，请稍后重试" },
      { status: 500 }
    );
  }
}
