"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { MEMBERSHIP_PLANS } from "@/lib/constants";

/**
 * 会员到期提醒弹窗
 * - 到期前 3 天提示续费
 * - 到期后自动降级为免费用户
 */
export function MembershipReminder() {
  const { membership, membershipExpireAt, setMembership } = useAuthStore();
  const [show, setShow] = useState(false);

  const remainingDays = useMemo(() => {
    if (!membershipExpireAt) return null;
    const now = Date.now();
    const expire = new Date(membershipExpireAt).getTime();
    const diff = Math.ceil((expire - now) / (1000 * 60 * 60 * 24));
    return diff;
  }, [membershipExpireAt]);

  useEffect(() => {
    if (membership === "free") return;
    if (remainingDays === null) return;

    // 到期后自动降级
    if (remainingDays <= 0) {
      setMembership("free", null);
      return;
    }

    // 3 天内提醒续费
    if (remainingDays <= 3) {
      setShow(true);
    }
  }, [membership, remainingDays, setMembership]);

  if (!show || membership === "free") return null;

  return (
    <div className="fixed inset-0 z-[65] flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-card">
        <h3 className="text-lg font-semibold">会员即将到期</h3>
        <p className="mt-2 text-sm text-muted">
          您的会员将在 {remainingDays} 天后到期，请及时续费以免影响使用。
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <Button variant="ghost" onClick={() => setShow(false)}>
            稍后提醒
          </Button>
          <Button onClick={() => (window.location.href = "/account")}>立即续费</Button>
        </div>
      </div>
    </div>
  );
}





