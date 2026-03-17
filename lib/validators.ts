import { AiRequestBase } from "./types";

export function parseAiRequest(payload: unknown): AiRequestBase | null {
  if (!payload || typeof payload !== "object") return null;
  const data = payload as AiRequestBase;
  if (!data.platform || !data.language || !data.input) return null;
  return data;
}





