import { NextRequest, NextResponse } from "next/server";

// 用户信息接口（预留）
export async function GET() {
  return NextResponse.json({
    success: true,
    message: "OK",
    data: {
      id: "demo",
      name: "演示账号",
      email: "demo@example.com"
    }
  });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as unknown;
  return NextResponse.json({ success: true, message: "已收到", data: body });
}





