import { NextResponse } from "next/server";
import { MEMBERSHIP_PLANS } from "@/lib/constants";

// 会员配置接口（预留）
export async function GET() {
  return NextResponse.json({ success: true, message: "OK", data: MEMBERSHIP_PLANS });
}





