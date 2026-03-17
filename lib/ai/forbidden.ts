/**
 * 东南亚电商平台违禁词库（示例，MVP 可扩展）
 */
export const FORBIDDEN_WORDS = [
  "假货",
  "仿品",
  "侵权",
  "走私",
  "裸露",
  "赌博",
  "毒品",
  "枪支",
  "爆炸物",
  "非法"
];

/**
 * 违禁词检测
 */
export function containsForbiddenWords(text: string): string[] {
  return FORBIDDEN_WORDS.filter((word) => text.includes(word));
}





