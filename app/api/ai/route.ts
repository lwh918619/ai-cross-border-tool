import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { AI_API_KEY, AI_BASE_URL, getMissingEnv } from "@/lib/env";

type UnifiedRequest = {
  provider: "gpt-5.2" | "qwen" | "deepl";
  task: string;
  payload: Record<string, unknown>;
};

export async function POST(request: NextRequest) {
  const body = (await request.json()) as unknown;
  if (!body || typeof body !== "object") {
    return NextResponse.json({ success: false, message: "请求体格式错误" }, { status: 400 });
  }

  const { provider, task, payload } = body as UnifiedRequest;
  if (!provider || !task || !payload) {
    return NextResponse.json({ success: false, message: "缺少必要参数" }, { status: 400 });
  }

  const missing = getMissingEnv();
  if (missing.length > 0) {
    return NextResponse.json({
      success: false,
      message: `缺少环境变量：${missing.join(", ")}`
    });
  }

  try {
    const response = await axios.post(
      `${AI_BASE_URL}/ai/generate`,
      { provider, task, payload },
      {
        headers: {
          Authorization: `Bearer ${AI_API_KEY}`
        }
      }
    );

    return NextResponse.json({ success: true, message: "OK", data: response.data });
  } catch (error) {
    return NextResponse.json({ success: false, message: "AI 服务调用失败" }, { status: 500 });
  }
}





