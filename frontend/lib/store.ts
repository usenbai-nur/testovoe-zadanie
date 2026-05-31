import { create } from "zustand";

interface UserStore {
  userInfo: Record<string, unknown> | null;
  setUserInfo: (info: Record<string, unknown>) => void;
  clearUserInfo: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  userInfo: null,
  setUserInfo: (info) => set({ userInfo: info }),
  clearUserInfo: () => set({ userInfo: null }),
}));