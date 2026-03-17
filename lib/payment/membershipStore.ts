import fs from "fs/promises";
import path from "path";
import { MembershipPlanId } from "@/lib/types";
import { getDailyQuota } from "@/lib/models";
import { calcExpireAt } from "./plans";

export type MembershipRecord = {
  userId: string;
  plan: MembershipPlanId;
  expireAt: string | null;
  remainingToday: number;
};

const DATA_DIR = path.join(process.cwd(), "data");
const MEMBER_FILE = path.join(DATA_DIR, "memberships.json");

/**
 * 读取会员记录
 */
export async function readMemberships(): Promise<MembershipRecord[]> {
  try {
    const content = await fs.readFile(MEMBER_FILE, "utf-8");
    return JSON.parse(content) as MembershipRecord[];
  } catch {
    return [];
  }
}

/**
 * 保存会员记录
 */
export async function saveMemberships(records: MembershipRecord[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(MEMBER_FILE, JSON.stringify(records, null, 2), "utf-8");
}

/**
 * 更新会员状态
 */
export async function updateMembership(userId: string, plan: MembershipPlanId) {
  const records = await readMemberships();
  const index = records.findIndex((item) => item.userId === userId);
  const expireAt = calcExpireAt(plan);
  const updated: MembershipRecord = {
    userId,
    plan,
    expireAt,
    remainingToday: getDailyQuota(plan)
  };

  if (index >= 0) {
    records[index] = updated;
  } else {
    records.unshift(updated);
  }

  await saveMemberships(records);
  return updated;
}

/**
 * 获取会员状态
 */
export async function getMembership(userId: string) {
  const records = await readMemberships();
  return records.find((item) => item.userId === userId) || null;
}





