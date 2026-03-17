"use client";

import { FeatureConfig } from "@/lib/types";
import { useMembershipGuard } from "@/hooks/useMembershipGuard";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { useToastStore } from "@/store/toastStore";

type FeatureCardProps = {
  feature: FeatureConfig;
  onSelect?: (feature: FeatureConfig) => void;
};

export function FeatureCard({ feature, onSelect }: FeatureCardProps) {
  const { requirePaidFeature } = useMembershipGuard();
  const { membership } = useAuthStore();
  const { push } = useToastStore();

  const isLocked = feature.isPaid && membership === "free";

  function handleClick() {
    if (isLocked) {
      // 免费用户点击付费功能时，先提示再弹出会员引导
      push("该功能为会员专享，请先开通会员", "info");
      requirePaidFeature(true);
      return;
    }

    onSelect?.(feature);
  }

  return (
    <div className="gradient-border">
      <div className="gradient-border-inner rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:bg-[#fffaf4] hover:shadow-lg">
        <h3 className="text-lg font-semibold">{feature.title}</h3>
        <p className="mt-2 text-sm text-muted">{feature.description}</p>
        <div className="relative mt-5 inline-flex items-center gap-2">
          <Button
            variant={feature.isPaid ? "primary" : "secondary"}
            size="sm"
            className={isLocked ? "cursor-not-allowed opacity-60" : ""}
            onClick={handleClick}
            disabled={isLocked}
          >
            {feature.isPaid ? "立即生成" : "免费体验"}
          </Button>
          {isLocked ? (
            <span className="rounded-full bg-[#ffe6da] px-2 py-1 text-xs text-[#d8674d]">
              会员专享
            </span>
          ) : null}
        </div>
        {isLocked ? (
          <div className="mt-3 text-xs text-[#d8674d]">开通会员即可解锁</div>
        ) : null}
      </div>
    </div>
  );
}
