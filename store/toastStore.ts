import { create } from "zustand";

export type ToastItem = {
  id: string;
  message: string;
  type: "success" | "error" | "info";
};

export type ToastState = {
  toasts: ToastItem[];
  push: (message: string, type?: ToastItem["type"]) => void;
  remove: (id: string) => void;
};

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (message, type = "info") =>
    set((state) => ({
      toasts: [...state.toasts, { id: crypto.randomUUID(), message, type }]
    })),
  remove: (id) =>
    set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) }))
}));




