import { MODEL_SWITCH } from "@/lib/models";
import {
  AiAdapter,
  GPT52Adapter,
  TongyiAdapter,
  DeepLAdapter,
  TongyiMultimodalAdapter
} from "@/lib/ai/adapters";

/**
 * AI 服务统一入口
 * - 根据配置切换底层模型
 * - 对上层业务提供统一接口
 */
export class AIService {
  private generationAdapter: AiAdapter;
  private translationAdapter: AiAdapter;
  private visionAdapter: AiAdapter;

  constructor() {
    this.generationAdapter = this.createGenerationAdapter();
    this.translationAdapter = this.createTranslationAdapter();
    this.visionAdapter = this.createVisionAdapter();
  }

  private createGenerationAdapter(): AiAdapter {
    return MODEL_SWITCH.generation === "tongyi"
      ? new TongyiAdapter()
      : new GPT52Adapter();
  }

  private createTranslationAdapter(): AiAdapter {
    if (MODEL_SWITCH.translation === "deepl") return new DeepLAdapter();
    if (MODEL_SWITCH.translation === "tongyi") return new TongyiAdapter();
    return new GPT52Adapter();
  }

  private createVisionAdapter(): AiAdapter {
    return new TongyiMultimodalAdapter();
  }

  /**
   * 文案类生成统一入口（标题/详情/话术/竞品）
   */
  async generateText(prompt: string) {
    return this.generationAdapter.generate({ prompt });
  }

  /**
   * 翻译统一入口
   */
  async translate(prompt: string) {
    return this.translationAdapter.generate({ prompt });
  }

  /**
   * 图片卖点提取入口
   */
  async extractFromImage(prompt: string) {
    return this.visionAdapter.generate({ prompt });
  }
}





