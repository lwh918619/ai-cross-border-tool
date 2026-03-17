import { NextRequest, NextResponse } from "next/server";

// 支付接口（预留），实际对接支付网关时替换
export async function POST(request: NextRequest) {
  const body = (await request.json()) as unknown;
  return NextResponse.json({ success: true, message: "支付请求已接收", data: body });
}





