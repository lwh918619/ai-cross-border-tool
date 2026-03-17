"use client";

import { useEffect } from "react";
import { useToastStore } from "@/store/toastStore";

export function ToastHost() {
  const { toasts, remove } = useToastStore();

  useEffect(() => {
    const timers = toasts.map((toast) =>
      setTimeout(() => remove(toast.id), 3000)
    );
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [toasts, remove]);

  return (
    <div className="fixed right-6 top-6 z-[70] flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`rounded-xl px-4 py-3 text-sm text-white shadow-card ${
            toast.type === "success"
              ? "bg-[#4caf50]"
              : toast.type === "error"
              ? "bg-[#e35d5b]"
              : "bg-[#6a8bff]"
          }`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}





