import { MembershipPlan } from "@/lib/types";
import { Button } from "@/components/ui/button";

type PlanCardProps = {
  plan: MembershipPlan;
  highlight?: boolean;
};

export function PlanCard({ plan, highlight }: PlanCardProps) {
  const isFree = plan.id === "free";

  return (
    <div className="gradient-border">
      <div
        className={`relative rounded-2xl border p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-lg hover:border-primary/40 ${
          highlight ? "border-primary" : "border-[#efe6db]"
        } bg-white`}
      >
        {highlight ? (
          <span className="absolute -top-3 right-4 rounded-full bg-primary px-3 py-1 text-xs text-white">
            最受欢迎
          </span>
        ) : null}
        {isFree ? (
          <span className="absolute -top-3 left-4 rounded-full bg-[#ffe6da] px-3 py-1 text-xs text-[#d8674d]">
            新用户首月 5 折
          </span>
        ) : null}
        <h3 className="text-lg font-semibold">{plan.name}</h3>
        <p className="mt-2 text-2xl font-bold text-foreground">{plan.priceLabel}</p>
        <ul className="mt-4 space-y-2 text-sm text-muted">
          <li>可用次数：{plan.permissions.monthlyQuota} / 月</li>
          <li>{plan.permissions.canUsePaidFeatures ? "全功能解锁" : "基础功能"}</li>
          <li>素材库云端保存</li>
        </ul>
        <Button
          variant={highlight ? "primary" : isFree ? "ghost" : "secondary"}
          size="sm"
          className={isFree ? "border border-[#f5b399] text-[#d8674d]" : ""}
        >
          立即开通
        </Button>
      </div>
    </div>
  );
}
