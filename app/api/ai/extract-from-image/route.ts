import { NextRequest, NextResponse } from "next/server";
import { AIService } from "@/lib/ai/AIService";
import { PROMPT_TEMPLATES } from "@/lib/promptTemplates";
import {
  AiApiRequestBody,
  AiApiResponse,
  checkPermission,
  errorResponse,
  getAndConsumeDailyQuota,
  validateInput,
  validateOutput
} from "@/lib/ai/helpers";

/**
 * 接口说明：extractFromImage
 * 请求体示例：
 * {
 *   "input": "商品卖点/需求描述",
 *   "language": "th",
 *   "extra": { "platform": "tiktok" }
 * }
 * 前端调用示例（axios）：
 * axios.post("/api/ai/extract-from-image", { input, language, extra })
 */
export async function POST(request: NextRequest) {
  // 1. 解析请求体
  const body = (await request.json()) as AiApiRequestBody;

  // 2. 权限与次数校验
  const permissionError = checkPermission(request);
  if (permissionError) return errorResponse(permissionError, 403);

  // 3. 输入校验与违禁词检测
  const inputError = validateInput(body);
  if (inputError) return errorResponse(inputError, 400);

  // 4. 生成提示词
  const prompt = PROMPT_TEMPLATES.extractFromImage(body.input);

  // 5. 调用统一 AI 服务
  try {
    const service = new AIService();
    const result = await service.extractFromImage(prompt);

    // 6. 生成内容违禁词检测
    const outputError = validateOutput(result.output);
    if (outputError) return errorResponse(outputError, 400);

    // 7. 扣减次数并更新 Cookie
    const { remainingToday, responseHeaders } = getAndConsumeDailyQuota(request, 1);

    const response: AiApiResponse = {
      success: true,
      message: "OK",
      data: {
        output: result.output,
        usage: result.usage,
        remainingToday
      }
    };

    return NextResponse.json(response, { headers: responseHeaders });
  } catch (error) {
    return errorResponse("AI 服务调用失败，请稍后重试", 500);
  }
}





