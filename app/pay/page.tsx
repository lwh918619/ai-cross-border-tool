"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { useToastStore } from "@/store/toastStore";

/**
 * 支付结果页（H5）
 * - 通过订单 ID 轮询查询支付状态
 */
export default function PayPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, setMembership, setRemainingToday } = useAuthStore();
  const { push } = useToastStore();
  const [status, setStatus] = useState<"pending" | "paid" | "failed" | "expired">("pending");

  const orderId = searchParams.get("orderId");

  async function queryOrder() {
    if (!orderId || !user?.id) return;
    const res = await fetch("/api/pay/query", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, userId: user.id })
    });
    const data = (await res.json()) as {
      success: boolean;
      data?: {
        order: { status: "pending" | "paid" | "failed" | "expired" };
        membership: { plan: "free" | "monthly" | "quarterly" | "yearly"; expireAt: string | null; remainingToday: number };
      };
    };

    if (!data.success || !data.data) return;
    setStatus(data.data.order.status);

    // 支付成功后同步会员状态
    if (data.data.order.status === "paid") {
      setMembership(data.data.membership.plan, data.data.membership.expireAt);
      setRemainingToday(data.data.membership.remainingToday);
    }
  }

  useEffect(() => {
    queryOrder();
    const timer = setInterval(queryOrder, 4000);
    return () => clearInterval(timer);
  }, [orderId]);

  useEffect(() => {
    if (status === "paid") {
      push("支付成功，会员已开通", "success");
    }
  }, [status, push]);

  const statusText = useMemo(() => {
    if (status === "paid") return "支付成功";
    if (status === "failed") return "支付失败";
    if (status === "expired") return "订单已过期";
    return "支付处理中";
  }, [status]);

  return (
    <div className="mx-auto w-[92vw] max-w-3xl py-14">
      <div className="rounded-3xl border border-[#efe6db] bg-white p-8 shadow-card">
        <h1 className="text-2xl md:text-3xl">支付状态</h1>
        <p className="mt-3 text-sm text-muted">订单号：{orderId}</p>
        <div className="mt-6 text-lg font-semibold">{statusText}</div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={queryOrder}>刷新状态</Button>
          <Button variant="ghost" onClick={() => router.push("/account")}>返回个人中心</Button>
        </div>
      </div>
    </div>
  );
}





