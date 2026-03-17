import { NextRequest, NextResponse } from "next/server";
import { parseAiRequest } from "@/lib/validators";
import { AiResponse } from "@/lib/types";

// AI 多语言客服话术生成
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
      output: `【${payload.language}】客服话术示例：${payload.input}`,
      usage: 1
    }
  };

  return NextResponse.json(response);
}





