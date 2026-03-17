import { useToastStore } from "@/store/toastStore";

type ToastVariant = "default" | "destructive";

type ToastOptions = {
  title?: string;
  description?: string;
  variant?: ToastVariant;
};

/**
 * 简化版 toast Hook
 * - 兼容 shadcn/ui 的 toast({ title, description, variant })
 */
export function toast(options: ToastOptions) {
  const { title, description, variant } = options;
  const store = useToastStore.getState();
  const message = [title, description].filter(Boolean).join("：");
  const type = variant === "destructive" ? "error" : "info";
  store.push(message || "操作完成", type);
}

