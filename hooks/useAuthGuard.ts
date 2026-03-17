"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export function useAuthGuard() {
  const router = useRouter();
  const { isLoggedIn, hydrate, hydrated } = useAuthStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated) return;
    if (!isLoggedIn) {
      router.replace("/auth");
    }
  }, [isLoggedIn, hydrated, router]);

  return { isLoggedIn, hydrated };
}
