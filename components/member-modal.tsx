"use client";

import { MEMBERSHIP_PLANS } from "@/lib/constants";
import { useUiStore } from "@/store/uiStore";
import { PlanCard } from "@/components/plan-card";
import { Button } from "@/components/ui/button";

export function MemberModal() {
  const { isMemberModalOpen, closeMemberModal } = useUiStore();

  if (!isMemberModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[55] flex items-center justify-center bg-black/40 px-4">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[#fbf9f5] p-8 shadow-card">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl">开通会员解锁全功能</h3>
            <p className="mt-2 text-sm text-muted">
              免费版仅可体验基础翻译功能，付费会员解锁全部 AI 生成能力。
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={closeMemberModal}>
            关闭
          </Button>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {MEMBERSHIP_PLANS.filter((plan) => plan.id !== "free").map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} highlight={index === 1} />
          ))}
        </div>
      </div>
    </div>
  );
}





