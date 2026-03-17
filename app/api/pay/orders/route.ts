import { NextRequest, NextResponse } from "next/server";
import { readOrders } from "@/lib/payment/storage";

/**
 * 订单列表接口
 * - 个人中心展示
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ success: false, message: "缺少用户ID" }, { status: 400 });
  }

  const orders = await readOrders();
  const userOrders = orders.filter((item) => item.userId === userId);

  return NextResponse.json({ success: true, message: "OK", data: userOrders });
}





