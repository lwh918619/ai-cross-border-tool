export const AI_BASE_URL = process.env.AI_BASE_URL || "";
export const AI_API_KEY = process.env.AI_API_KEY || "";

export function getMissingEnv(): string[] {
  const missing: string[] = [];
  if (!AI_BASE_URL) missing.push("AI_BASE_URL");
  if (!AI_API_KEY) missing.push("AI_API_KEY");
  return missing;
}





