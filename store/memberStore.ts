"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

// 会员类型定义
export type MemberLevel = "free" | "monthly" | "quarterly" | "yearly";

// 会员套餐权益配置（和付费页面100%对齐）
export const MEMBER_PACKAGES = {
  free: {
    name: "免费版",
    price: 0,
    dailyLimit: 3, // 每日生成次数上限
    languages: ["英语"],
    canUseCompetitorAnalysis: false,
    materialLimit: 10,
    customerService: "无"
  },
  monthly: {
    name: "月卡会员",
    price: 149,
    dailyLimit: -1, // -1代表无限次
    languages: ["泰语", "越南语", "印尼语", "马来语", "西班牙语", "英语"],
    canUseCompetitorAnalysis: true,
    materialLimit: -1,
    customerService: "工作日响应"
  },
  quarterly: {
    name: "季卡会员",
    price: 399,
    dailyLimit: -1,
    languages: ["泰语", "越南语", "印尼语", "马来语", "西班牙语", "英语"],
    canUseCompetitorAnalysis: true,
    materialLimit: -1,
    customerService: "优先响应"
  },
  yearly: {
    name: "年卡会员",
    price: 1299,
    priceOriginal: 1788, // 原价，用于显示优惠
    dailyLimit: -1,
    languages: ["泰语", "越南语", "印尼语", "马来语", "西班牙语", "英语"],
    canUseCompetitorAnalysis: true,
    materialLimit: -1,
    customerService: "1对1专属服务"
  }
};

// 会员状态类型
interface MemberState {
  // 用户基础信息
  isLogin: boolean;
  userId: string;
  nickname: string;
  // 会员核心信息
  memberLevel: MemberLevel;
  memberExpireTime: string; // 会员到期时间
  dailyUsedCount: number; // 当日已使用次数
  lastUseDate: string; // 最后使用日期（用于重置每日次数）
  // 核心方法
  // 登录/登出
  login: (userInfo: {
    userId: string;
    nickname: string;
    memberLevel: MemberLevel;
    memberExpireTime: string;
    dailyUsedCount: number;
  }) => void;
  logout: () => void;
  // 扣减使用次数（AI功能调用时触发）
  useGenerateCount: () => boolean;
  // 检查是否有使用权限
  checkGeneratePermission: () => { canUse: boolean; message: string };
  // 支付成功后更新会员信息
  updateMemberInfo: (level: MemberLevel, expireTime: string) => void;
  // 重置每日使用次数（跨天自动触发）
  resetDailyCountIfNeed: () => void;
}

// 全局会员状态管理
export const useMemberStore = create<MemberState>()(
  persist(
    (set, get) => ({
      // 初始默认值（免费游客状态）
      isLogin: false,
      userId: "",
      nickname: "游客",
      memberLevel: "free",
      memberExpireTime: "",
      dailyUsedCount: 0,
      lastUseDate: new Date().toLocaleDateString(),

      // 登录方法
      login: (userInfo) => {
        set({
          isLogin: true,
          userId: userInfo.userId,
          nickname: userInfo.nickname,
          memberLevel: userInfo.memberLevel,
          memberExpireTime: userInfo.memberExpireTime,
          dailyUsedCount: userInfo.dailyUsedCount,
          lastUseDate: new Date().toLocaleDateString()
        });
      },

      // 登出方法
      logout: () => {
        set({
          isLogin: false,
          userId: "",
          nickname: "游客",
          memberLevel: "free",
          memberExpireTime: "",
          dailyUsedCount: 0,
          lastUseDate: new Date().toLocaleDateString()
        });
      },

      // 扣减使用次数，返回是否扣减成功
      useGenerateCount: () => {
        const state = get();
        // 先重置跨天的次数
        state.resetDailyCountIfNeed();
        // 会员无限次，直接返回成功
        if (state.memberLevel !== "free") {
          return true;
        }
        // 免费版检查次数
        const { dailyLimit } = MEMBER_PACKAGES.free;
        if (state.dailyUsedCount >= dailyLimit) {
          return false;
        }
        // 扣减次数
        set({ dailyUsedCount: state.dailyUsedCount + 1 });
        return true;
      },

      // 检查生成权限
      checkGeneratePermission: () => {
        const state = get();
        state.resetDailyCountIfNeed();
        const currentPackage = MEMBER_PACKAGES[state.memberLevel];

        // 免费版检查次数
        if (state.memberLevel === "free") {
          if (state.dailyUsedCount >= currentPackage.dailyLimit) {
            return {
              canUse: false,
              message: "今日免费次数已用完，请升级会员解锁无限次使用"
            };
          }
        }

        return { canUse: true, message: "权限正常" };
      },

      // 支付成功后更新会员信息
      updateMemberInfo: (level, expireTime) => {
        set({
          memberLevel: level,
          memberExpireTime: expireTime,
          dailyUsedCount: 0 // 升级后重置当日次数
        });
      },

      // 跨天自动重置每日次数
      resetDailyCountIfNeed: () => {
        const state = get();
        const today = new Date().toLocaleDateString();
        if (state.lastUseDate !== today) {
          set({
            dailyUsedCount: 0,
            lastUseDate: today
          });
        }
      }
    }),
    {
      name: "cross-border-ai-member-store", // 本地存储的key
      partialize: (state) => ({
        // 只持久化需要本地存储的字段
        isLogin: state.isLogin,
        userId: state.userId,
        nickname: state.nickname,
        memberLevel: state.memberLevel,
        memberExpireTime: state.memberExpireTime,
        dailyUsedCount: state.dailyUsedCount,
        lastUseDate: state.lastUseDate
      })
    }
  )
);
