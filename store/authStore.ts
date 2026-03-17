import { create } from "zustand";
import { MEMBERSHIP_PLANS } from "@/lib/constants";
import {
  clearMembership,
  clearMembershipExpire,
  clearUser,
  loadDailyRemaining,
  loadMembership,
  loadMembershipExpire,
  loadUser,
  parseStored,
  saveDailyRemaining,
  saveMembership,
  saveMembershipExpire,
  saveUser
} from "@/lib/storage";
import { MembershipPlanId, UserProfile } from "@/lib/types";
import { getDailyQuota } from "@/lib/models";

export type AuthState = {
  user: UserProfile | null;
  membership: MembershipPlanId;
  membershipExpireAt: string | null;
  remainingToday: number;
  isLoggedIn: boolean;
  hydrated: boolean;
  hydrate: () => void;
  login: (user: UserProfile) => void;
  logout: () => void;
  setMembership: (plan: MembershipPlanId, expireAt?: string | null) => void;
  setRemainingToday: (remaining: number) => void;
};

const defaultPlan: MembershipPlanId = "free";

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  membership: defaultPlan,
  membershipExpireAt: null,
  remainingToday: 0,
  isLoggedIn: false,
  hydrated: false,
  hydrate: () => {
    const storedUser = parseStored<UserProfile | null>(loadUser(), null);
    const storedMembership = loadMembership() as MembershipPlanId | null;
    const storedExpire = loadMembershipExpire();
    const storedRemaining = loadDailyRemaining();

    const planExists = MEMBERSHIP_PLANS.some((plan) => plan.id === storedMembership);
    const finalPlan = planExists && storedMembership ? storedMembership : defaultPlan;

    set({
      user: storedUser,
      membership: finalPlan,
      membershipExpireAt: storedExpire ?? null,
      remainingToday: storedRemaining ? Number(storedRemaining) : getDailyQuota(finalPlan),
      isLoggedIn: Boolean(storedUser),
      hydrated: true
    });
  },
  login: (user) => {
    saveUser(JSON.stringify(user));
    saveMembership(user.membership);
    if (user.membershipExpireAt) saveMembershipExpire(user.membershipExpireAt);
    const daily = user.remainingToday ?? getDailyQuota(user.membership);
    saveDailyRemaining(String(daily));
    set({
      user,
      membership: user.membership,
      membershipExpireAt: user.membershipExpireAt ?? null,
      remainingToday: daily,
      isLoggedIn: true,
      hydrated: true
    });
  },
  logout: () => {
    clearUser();
    clearMembership();
    clearMembershipExpire();
    set({
      user: null,
      membership: defaultPlan,
      membershipExpireAt: null,
      remainingToday: getDailyQuota(defaultPlan),
      isLoggedIn: false,
      hydrated: true
    });
  },
  setMembership: (plan, expireAt) => {
    saveMembership(plan);
    if (expireAt) saveMembershipExpire(expireAt);
    const daily = getDailyQuota(plan);
    saveDailyRemaining(String(daily));
    set((state) => ({
      membership: plan,
      membershipExpireAt: expireAt ?? state.membershipExpireAt,
      remainingToday: daily,
      user: state.user ? { ...state.user, membership: plan, membershipExpireAt: expireAt } : state.user
    }));
  },
  setRemainingToday: (remaining) => {
    saveDailyRemaining(String(remaining));
    set({ remainingToday: remaining });
  }
}));




