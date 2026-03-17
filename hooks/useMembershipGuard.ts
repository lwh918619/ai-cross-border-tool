"use client";

import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/uiStore";

export function useMembershipGuard() {
  const { membership } = useAuthStore();
  const { openMemberModal } = useUiStore();

  function requirePaidFeature(isPaid: boolean) {
    if (!isPaid) return true;
    if (membership === "free") {
      openMemberModal();
      return false;
    }
    return true;
  }

  return { requirePaidFeature };
}





