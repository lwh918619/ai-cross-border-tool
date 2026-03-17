/**
 * 跨境电商专属提示词模板
 * 说明：模板可直接替换为你 App 内同名模板内容
 */
export const PROMPT_TEMPLATES = {
  title: (input: string) =>
    `你是资深跨境电商运营，输出高转化商品标题。商品信息：${input}`,
  description: (input: string) =>
    `生成结构化商品详情页文案，包含卖点、场景、FAQ。商品信息：${input}`,
  serviceTalk: (input: string) =>
    `生成多语言客服话术（售前/售后/物流）。问题描述：${input}`,
  translate: (input: string) =>
    `电商语境翻译，避免直译生硬。原文：${input}`,
  competitor: (input: string) =>
    `分析竞品卖点与差异化优势，输出要点清单。竞品信息：${input}`,
  extractFromImage: (input: string) =>
    `根据图片识别商品卖点并输出要点。补充描述：${input}`
};





