import { NextRequest, NextResponse } from "next/server";
import { parseAiRequest } from "@/lib/validators";
import { AiResponse } from "@/lib/types";

// AI 商品标题生成
export async function POST(request: NextRequest) {
  const body = (await request.json()) as unknown;
  const payload = parseAiRequest(body);
  if (!payload) {
    return NextResponse.json({ success: false, message: "参数缺失" } satisfies AiResponse, {
      status: 400
    });
  }

  const response: AiResponse = {
    success: true,
    message: "OK",
    data: {
      output: `【${payload.language}】${payload.input} - AI 生成标题示例`,
      usage: 1
    }
  };

  return NextResponse.json(response);
}





