import { create } from "zustand";

export type StudentStep1 = {
  fullName: string;
  university: string;
  degree: string;
  yearOfStudy: string;
  photoUrl: string;
};

export type StudentStep2 = {
  hobbies: string[];
  motivation: string;
  dreamCompanyType: string;
};

export type StudentStep3 = {
  technicalSkills: string[];
  domainPreference: string;
  skillLevel: string;
};

export type StudentStep4 = {
  hoursPerWeek: string;
  startDate: string;
  workStyle: string;
  duration: string;
};

export type StudentStep5 = {
  wantToLearn: string;
  careerGoal: string;
  openToEquity: boolean;
};

export type StudentProfile = StudentStep1 &
  StudentStep2 &
  StudentStep3 &
  StudentStep4 &
  StudentStep5;

interface StudentStore {
  studentProfile: Partial<StudentProfile>;
  setStudentProfile: (data: Partial<StudentProfile>) => void;
  resetStudentProfile: () => void;
}

export const useStudentStore = create<StudentStore>((set) => ({
  studentProfile: {},
  setStudentProfile: (data) =>
    set((state) => ({
      studentProfile: { ...state.studentProfile, ...data },
    })),
  resetStudentProfile: () => set({ studentProfile: {} }),
}));
