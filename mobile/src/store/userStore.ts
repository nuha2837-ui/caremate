import { create } from 'zustand';

interface UserState {
  userName: string;
  emergencyContact: string;
  isElderlyMode: boolean;
  hasOnboarded: boolean;
  setUserName: (name: string) => void;
  setEmergencyContact: (contact: string) => void;
  setIsElderlyMode: (isElderly: boolean) => void;
  completeOnboarding: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  userName: '',
  emergencyContact: '',
  isElderlyMode: false,
  hasOnboarded: false,
  setUserName: (userName) => set({ userName }),
  setEmergencyContact: (emergencyContact) => set({ emergencyContact }),
  setIsElderlyMode: (isElderlyMode) => set({ isElderlyMode }),
  completeOnboarding: () => set({ hasOnboarded: true }),
}));
