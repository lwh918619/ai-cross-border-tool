"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { useAuthStore } from "@/store/authStore";
import { MEMBERSHIP_PLANS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { useUiStore } from "@/store/uiStore";
import { useMaterialStore } from "@/store/materialStore";
import { MembershipPlanId } from "@/lib/types";
import { PayChannel, PayProvider, OrderRecord } from "@/lib/payment/types";
import { PLAN_PRICES } from "@/lib/payment/plans";
import { useToastStore } from "@/store/toastStore";
import { useRouter } from "next/navigation";

/**
 * 个人中心
 * - 会员信息展示
 * - 订单记录
 * - 会员支付入口
 */
export default function AccountPage() {
  const { isLoggedIn, hydrated } = useAuthGuard();
  const router = useRouter();
  const { user, membership, membershipExpireAt, remainingToday } = useAuthStore();
  const { openMemberModal } = useUiStore();
  const { materials } = useMaterialStore();
  const { push } = useToastStore();
  const currentPlan = MEMBERSHIP_PLANS.find((plan) => plan.id === membership);

  // 支付表单状态
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlanId>("monthly");
  const [channel, setChannel] = useState<PayChannel>("wechat");
  const [provider, setProvider] = useState<PayProvider>("hupijiao");
  const [payUrl, setPayUrl] = useState<string>("");

  // 订单记录
  const [orders, setOrders] = useState<OrderRecord[]>([]);

  async function fetchOrders() {
    if (!user?.id) return;
    const res = await fetch(`/api/pay/orders?userId=${user.id}`);
    const data = (await res.json()) as { success: boolean; data?: OrderRecord[] };
    if (data.success && data.data) setOrders(data.data);
  }

  useEffect(() => {
    fetchOrders();
  }, [user?.id]);

  async function handleCreateOrder() {
    if (!user?.id) {
      push("请先登录", "error");
      return;
    }

    const res = await fetch("/api/pay/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user.id,
        plan: selectedPlan,
        channel,
        provider
      })
    });

    const data = (await res.json()) as {
      success: boolean;
      message: string;
      data?: { orderId: string; payUrl: string };
    };

    if (!data.success || !data.data) {
      push(data.message || "创建订单失败", "error");
      return;
    }

    setPayUrl(data.data.payUrl);
    // 跳转到支付结果页进行轮询
    router.push(`/pay?orderId=${data.data.orderId}`);
  }

  const planPrice = useMemo(() => PLAN_PRICES[selectedPlan], [selectedPlan]);

  if (!hydrated) {
    return (
      <div className="mx-auto w-[92vw] max-w-6xl py-12">
        <div className="rounded-2xl border border-[#efe6db] bg-white p-6 text-sm text-muted">
          正在加载用户信息...
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="mx-auto w-[92vw] max-w-6xl py-12">
        <div className="rounded-2xl border border-[#efe6db] bg-white p-6 text-sm text-muted">
          未登录，正在跳转到登录页...
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-[92vw] max-w-6xl py-12">
      <h1 className="text-3xl md:text-4xl">个人中心</h1>
      <p className="mt-3 text-sm text-muted">管理会员与素材库数据。</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold">账号信息</h2>
          <div className="mt-3 text-sm text-muted">
            <p>用户名：{user?.name}</p>
            <p>邮箱：{user?.email}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold">会员状态</h2>
          <p className="mt-2 text-sm text-muted">当前套餐：{currentPlan?.name}</p>
          <p className="mt-2 text-sm text-muted">到期时间：{membershipExpireAt || "-"}</p>
          <p className="mt-2 text-sm text-muted">当日剩余次数：{remainingToday}</p>
          <Button size="sm" className="mt-4" onClick={openMemberModal}>
            升级会员
          </Button>
        </div>
      </div>

      {/* 支付入口 */}
      <div className="mt-8 rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card">
        <h2 className="text-lg font-semibold">开通会员</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <label className="text-xs text-muted">选择套餐</label>
            <select
              className="h-11 rounded-xl border border-[#e6ddd3] bg-white px-3 text-sm"
              value={selectedPlan}
              onChange={(event) => setSelectedPlan(event.target.value as MembershipPlanId)}
            >
              <option value="monthly">月卡 ￥149</option>
              <option value="quarterly">季卡 ￥399</option>
              <option value="yearly">年卡 ￥1299</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs text-muted">支付方式</label>
            <select
              className="h-11 rounded-xl border border-[#e6ddd3] bg-white px-3 text-sm"
              value={channel}
              onChange={(event) => setChannel(event.target.value as PayChannel)}
            >
              <option value="wechat">微信支付</option>
              <option value="alipay">支付宝H5</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs text-muted">支付服务商</label>
            <select
              className="h-11 rounded-xl border border-[#e6ddd3] bg-white px-3 text-sm"
              value={provider}
              onChange={(event) => setProvider(event.target.value as PayProvider)}
            >
              <option value="hupijiao">虎皮椒</option>
              <option value="paidun">派盾</option>
            </select>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="text-sm text-muted">应付金额：￥{planPrice}</div>
          <Button onClick={handleCreateOrder}>立即支付</Button>
        </div>
        {payUrl ? (
          <div className="mt-3 text-xs text-muted">支付链接：{payUrl}</div>
        ) : null}
      </div>

      {/* 订单记录 */}
      <div className="mt-8 rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card">
        <h2 className="text-lg font-semibold">订单记录</h2>
        <div className="mt-4 grid gap-3">
          {orders.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#efe6db] bg-[#faf8f4] p-4 text-sm text-muted">
              暂无订单记录
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#efe6db] bg-[#faf8f4] p-4 text-sm"
              >
                <div>订单号：{order.id}</div>
                <div>套餐：{order.plan}</div>
                <div>状态：{order.status}</div>
                <div>金额：￥{order.amount}</div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-[#efe6db] bg-white p-6 shadow-card">
        <h2 className="text-lg font-semibold">我的素材库</h2>
        <p className="mt-2 text-sm text-muted">
          生成内容将自动保存，可用于多店铺复用。
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {materials.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#efe6db] bg-[#faf8f4] p-4 text-sm text-muted">
              暂无素材，请先生成内容。
            </div>
          ) : (
            materials.slice(0, 6).map((item) => (
              <div key={item} className="rounded-xl border border-[#efe6db] bg-[#faf8f4] p-4 text-sm">
                {item}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
