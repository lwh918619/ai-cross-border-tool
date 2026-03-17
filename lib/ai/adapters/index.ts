import { MODEL_API_CONFIG } from "@/lib/models";

/**
 * 统一适配器接口
 */
export type AiAdapterRequest = {
  prompt: string;
  language?: string;
  extra?: Record<string, unknown>;
};

export type AiAdapterResponse = {
  output: string;
  usage: number;
};

export interface AiAdapter {
  generate(request: AiAdapterRequest): Promise<AiAdapterResponse>;
}

/**
 * GPT-5.2 适配器（文案生成主模型）
 */
export class GPT52Adapter implements AiAdapter {
  async generate(request: AiAdapterRequest): Promise<AiAdapterResponse> {
    // 说明：此处保留统一调用方式，后续替换为真实 GPT API
    const { prompt } = request;
    return {
      output: `【GPT-5.2】${prompt}`,
      usage: 1
    };
  }
}

/**
 * 通义千问适配器（备选文案生成）
 */
export class TongyiAdapter implements AiAdapter {
  async generate(request: AiAdapterRequest): Promise<AiAdapterResponse> {
    const { prompt } = request;
    return {
      output: `【通义千问】${prompt}`,
      usage: 1
    };
  }
}

/**
 * DeepL 适配器（翻译专用）
 */
export class DeepLAdapter implements AiAdapter {
  async generate(request: AiAdapterRequest): Promise<AiAdapterResponse> {
    const { prompt } = request;
    return {
      output: `【DeepL】${prompt}`,
      usage: 1
    };
  }
}

/**
 * 通义多模态适配器（图片卖点提取）
 */
export class TongyiMultimodalAdapter implements AiAdapter {
  async generate(request: AiAdapterRequest): Promise<AiAdapterResponse> {
    const { prompt } = request;
    return {
      output: `【通义多模态】${prompt}`,
      usage: 1
    };
  }
}





