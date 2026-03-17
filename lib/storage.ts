import Cookies from "js-cookie";
import { safeJsonParse } from "./utils";

const USER_KEY = "acb_user";
const MEMBERSHIP_KEY = "acb_membership";
const MATERIAL_KEY = "acb_materials";
const MEMBERSHIP_EXPIRE_KEY = "acb_membership_expire";
const DAILY_REMAINING_KEY = "acb_daily_remaining";

export function saveUser(value: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USER_KEY, value);
  Cookies.set(USER_KEY, value, { expires: 7 });
}

export function loadUser(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(USER_KEY) || Cookies.get(USER_KEY) || null;
}

export function clearUser() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(USER_KEY);
  Cookies.remove(USER_KEY);
}

export function saveMembership(value: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(MEMBERSHIP_KEY, value);
  Cookies.set(MEMBERSHIP_KEY, value, { expires: 7 });
}

export function loadMembership(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(MEMBERSHIP_KEY) || Cookies.get(MEMBERSHIP_KEY) || null;
}

export function clearMembership() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(MEMBERSHIP_KEY);
  Cookies.remove(MEMBERSHIP_KEY);
}

export function saveMembershipExpire(value: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(MEMBERSHIP_EXPIRE_KEY, value);
  Cookies.set(MEMBERSHIP_EXPIRE_KEY, value, { expires: 30 });
}

export function loadMembershipExpire(): string | null {
  if (typeof window === "undefined") return null;
  return (
    localStorage.getItem(MEMBERSHIP_EXPIRE_KEY) ||
    Cookies.get(MEMBERSHIP_EXPIRE_KEY) ||
    null
  );
}

export function clearMembershipExpire() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(MEMBERSHIP_EXPIRE_KEY);
  Cookies.remove(MEMBERSHIP_EXPIRE_KEY);
}

export function saveDailyRemaining(value: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(DAILY_REMAINING_KEY, value);
  Cookies.set(DAILY_REMAINING_KEY, value, { expires: 1 });
}

export function loadDailyRemaining(): string | null {
  if (typeof window === "undefined") return null;
  return (
    localStorage.getItem(DAILY_REMAINING_KEY) ||
    Cookies.get(DAILY_REMAINING_KEY) ||
    null
  );
}

export function saveMaterials(value: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(MATERIAL_KEY, value);
  Cookies.set(MATERIAL_KEY, value, { expires: 7 });
}

export function loadMaterials(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(MATERIAL_KEY) || Cookies.get(MATERIAL_KEY) || null;
}

export function parseStored<T>(value: string | null, fallback: T): T {
  return safeJsonParse<T>(value, fallback);
}





