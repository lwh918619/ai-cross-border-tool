import { NextRequest, NextResponse } from "next/server";

// GET 查询订单状态
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const orderId = searchParams.get("orderId");

    if (!orderId) {
      return NextResponse.json({ code: -1, message: "订单号不能为空" });
    }

    // 这里替换成你的数据库查询逻辑，查询订单的支付状态
    // 示例：模拟查询订单
    const orderInfo = {
      orderId,
      payStatus: "success", // pending:待支付 success:支付成功 fail:支付失败 timeout:超时
      memberLevel: "yearly",
      expireTime: "2027-03-17",
      message: "支付成功"
    };

    return NextResponse.json({
      code: 0,
      message: "查询成功",
      data: orderInfo
    });
  } catch (error) {
    console.error("查询订单错误：", error);
    return NextResponse.json({ code: -1, message: "服务器内部错误" });
  }
}
