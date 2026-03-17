"use client";

import { useAuthGuard } from "@/hooks/useAuthGuard";
import { useMaterialStore } from "@/store/materialStore";

export default function ResultsPage() {
  const { isLoggedIn, hydrated } = useAuthGuard();
  const { materials } = useMaterialStore();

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
      <h1 className="text-3xl md:text-4xl">结果展示</h1>
      <p className="mt-3 text-sm text-muted">
        查看最近生成的标题、详情页、客服话术与竞品分析结果。
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {materials.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#efe6db] bg-white p-6 text-sm text-muted">
            暂无结果，请先在功能页生成内容。
          </div>
        ) : (
          materials.map((item) => (
            <div key={item} className="rounded-2xl border border-[#efe6db] bg-white p-5 shadow-card">
              <div className="text-sm font-semibold">{item}</div>
              <p className="mt-2 text-xs text-muted">
                结果已同步到素材库，可用于多店铺复用。
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
