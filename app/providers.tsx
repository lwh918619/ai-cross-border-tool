"use client";

import { PropsWithChildren, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { useMaterialStore } from "@/store/materialStore";

export function Providers({ children }: PropsWithChildren) {
  const { hydrate } = useAuthStore();
  const { hydrate: hydrateMaterials } = useMaterialStore();

  useEffect(() => {
    hydrate();
    hydrateMaterials();
  }, [hydrate, hydrateMaterials]);

  return <>{children}</>;
}





