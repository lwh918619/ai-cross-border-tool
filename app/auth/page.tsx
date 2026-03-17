"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { useMemberStore } from "@/store/memberStore";
import { MEMBERSHIP_PLANS } from "@/lib/constants";
import { MembershipPlanId } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useToastStore } from "@/store/toastStore";

export default function AuthPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState<MembershipPlanId>("free");
  const { login } = useAuthStore();
  const { login: loginMember } = useMemberStore();
  const { push } = useToastStore();
  const router = useRouter();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      push("请填写完整信息", "error");
      return;
    }

    const userId = crypto.randomUUID();
    login({
      id: userId,
      name,
      email,
      membership: plan
    });
    // 同步会员 Store（用于付费页与会员展示）
    loginMember({
      userId,
      nickname: name,
      memberLevel: plan,
      memberExpireTime: "",
      dailyUsedCount: 0
    });
    push("登录成功", "success");
    router.replace("/account");
  }

  return (
    <div className="mx-auto flex w-[92vw] max-w-4xl flex-col gap-8 py-14 md:flex-row">
      <div className="flex-1">
        <h1 className="text-3xl md:text-4xl">登录 / 注册</h1>
        <p className="mt-3 text-sm text-muted">
          体验 AI 多语言跨境运营工具，免费版即可试用翻译能力。
        </p>
      </div>
      <form
        className="flex-1 rounded-3xl border border-[#efe6db] bg-white p-8 shadow-card"
        onSubmit={handleSubmit}
      >
        <div className="grid gap-4">
          <div>
            <label className="text-xs text-muted">昵称</label>
            <Input value={name} onChange={(event) => setName(event.target.value)} />
          </div>
          <div>
            <label className="text-xs text-muted">邮箱</label>
            <Input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div>
            <label className="text-xs text-muted">选择会员</label>
            <select
              className="mt-1 h-11 w-full rounded-xl border border-[#e6ddd3] bg-white px-3 text-sm"
              value={plan}
              onChange={(event) => setPlan(event.target.value as MembershipPlanId)}
            >
              {MEMBERSHIP_PLANS.map((planItem) => (
                <option key={planItem.id} value={planItem.id}>
                  {planItem.name} - {planItem.priceLabel}
                </option>
              ))}
            </select>
          </div>
          <Button type="submit">立即进入</Button>
        </div>
      </form>
    </div>
  );
}





