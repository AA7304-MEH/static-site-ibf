import { create } from "zustand";

export type FounderStep1 = {
  fullName: string;
  role: string;
  linkedin: string;
  photoUrl: string;
};

export type FounderStep2 = {
  companyName: string;
  stage: string;
  industry: string;
  website: string;
  location: string;
  teamSize: string;
};

export type FounderStep3 = {
  pitch: string;
  problem: string;
  targetAudience: string;
  techStack: string;
  features: string[];
};

export type FounderStep4 = {
  rolesNeeded: string[];
  duration: string;
  isPaid: boolean;
  workStyle: string;
  startDate: string;
};

export type FounderStep5 = {
  internLearning: string;
  cultureTags: string[];
  perks: string;
};

export type FounderProfile = FounderStep1 &
  FounderStep2 &
  FounderStep3 &
  FounderStep4 &
  FounderStep5;

interface FounderStore {
  founderProfile: Partial<FounderProfile>;
  setFounderProfile: (data: Partial<FounderProfile>) => void;
  resetFounderProfile: () => void;
}

export const useFounderStore = create<FounderStore>((set) => ({
  founderProfile: {},
  setFounderProfile: (data) =>
    set((state) => ({
      founderProfile: { ...state.founderProfile, ...data },
    })),
  resetFounderProfile: () => set({ founderProfile: {} }),
}));
