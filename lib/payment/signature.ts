import crypto from "crypto";

/**
 * 生成签名：将参数按字典序拼接后进行 HMAC-SHA256
 * - 用于支付回调验签
 */
export function signPayload(payload: Record<string, string>, secret: string): string {
  const sortedKeys = Object.keys(payload).sort();
  const baseString = sortedKeys.map((key) => `${key}=${payload[key]}`).join("&");
  return crypto.createHmac("sha256", secret).update(baseString).digest("hex");
}

/**
 * 验证签名
 */
export function verifySignature(
  payload: Record<string, string>,
  secret: string,
  signature: string
): boolean {
  const expected = signPayload(payload, secret);
  return expected === signature;
}





