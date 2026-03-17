"use client";

import { useUiStore } from "@/store/uiStore";

export function LoadingModal() {
  const { isLoading, loadingText } = useUiStore();

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50">
      <div className="rounded-2xl bg-white px-8 py-6 text-center shadow-card">
        <div className="text-lg font-semibold">{loadingText}</div>
        <p className="mt-2 text-sm text-muted">请稍候...</p>
      </div>
    </div>
  );
}





