import { PersonalInfo, ResumeData, WorkExperience } from "@/types/resume";
import { Resume } from "@prisma/client";
import { create } from "zustand";

type ResumeStore = {
  resume: ResumeData | null;
  setResume: (
    resume:
      | ResumeData
      | ((_prev: ResumeData | null) => ResumeData | null)
      | null,
  ) => void;
  resumes: ResumeData[];
  setResumes: (
    resumes:
      | ResumeData[]
      | ((_prev: ResumeData[] | []) => ResumeData[] | [])
      | [],
  ) => void;
  setSummary: (summary: string) => void;
  setPersonalInfo: (personalInfo: PersonalInfo) => void;
  // setWorkExperiences: (workExperiences: WorkExperience[]) => void;
  autoSaveStatus: string | null;
  setAutoSaveStatus: (status: string) => void;
};

// TODO: Store one application ResumeData shape and avoid mutating it with
// UI-only form state. If server saves fail, consider optimistic rollback or
// keep pending patches separately.
export const useResumeStore = create<ResumeStore>((set) => ({
  resume: null,
  setResume: (resume) =>
    set((state) => ({
      resume: resume instanceof Function ? resume(state.resume) : resume,
    })),
  resumes: [],
  setResumes: (resumes) =>
    set((state) => ({
      resumes: resumes instanceof Function ? resumes(state.resumes) : resumes,
    })),
  setSummary: (summary) =>
    set((state) => ({
      resume: state.resume ? { ...state.resume, summary } : null,
    })),
  setPersonalInfo: (personalInfo) =>
    set((state) => ({
      resume: state.resume ? { ...state.resume, personalInfo } : null,
    })),
  // setWorkExperiences: (workExperiences) =>
  //   set((state) => ({
  //     resume: state.resume ? { ...state.resume, workExperiences } : null,
  //   })),
  autoSaveStatus: null,
  setAutoSaveStatus: (status) => set({ autoSaveStatus: status }),
}));
