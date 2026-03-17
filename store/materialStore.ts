import { create } from "zustand";
import { loadMaterials, parseStored, saveMaterials } from "@/lib/storage";

export type MaterialState = {
  materials: string[];
  hydrate: () => void;
  addMaterial: (value: string) => void;
};

export const useMaterialStore = create<MaterialState>((set) => ({
  materials: [],
  hydrate: () => {
    const stored = parseStored<string[]>(loadMaterials(), []);
    set({ materials: stored });
  },
  addMaterial: (value) => {
    set((state) => {
      const updated = [value, ...state.materials].slice(0, 20);
      saveMaterials(JSON.stringify(updated));
      return { materials: updated };
    });
  }
}));




