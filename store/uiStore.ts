import { create } from "zustand";

export type UiState = {
  isMemberModalOpen: boolean;
  isLoading: boolean;
  loadingText: string;
  openMemberModal: () => void;
  closeMemberModal: () => void;
  showLoading: (text?: string) => void;
  hideLoading: () => void;
};

export const useUiStore = create<UiState>((set) => ({
  isMemberModalOpen: false,
  isLoading: false,
  loadingText: "",
  openMemberModal: () => set({ isMemberModalOpen: true }),
  closeMemberModal: () => set({ isMemberModalOpen: false }),
  showLoading: (text) => set({ isLoading: true, loadingText: text ?? "加载中..." }),
  hideLoading: () => set({ isLoading: false, loadingText: "" })
}));




