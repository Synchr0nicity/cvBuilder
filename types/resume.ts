import { ZodUUID } from "zod";

export type WorkExperience = {
  id?: ZodUUID;
  jobTitle: string;
  company: string;
  description: string;
  location?: string;
  startDate?: string;
  endDate?: string;
};

// TODO: Keep persisted/entity types separate from form draft types if there are
// legitimate differences (for example, database IDs/nullability vs UI defaults).
// Prefer Zod-inferred types at Zod/form boundaries where practical.
export type PersonalInfo = {
  firstName: string;
  lastName?: string;
  phone?: string;
  email?: string;
  profession?: string;
};

export type ResumeData = {
  id: string;
  title: string;
  personalInfo?: PersonalInfo | null;
  summary?: string | null;
  workExperiences?: WorkExperience[];
};

export type CreateResumeData = {
  title: string;
  workExperiences?: WorkExperience[];
  personalInfo?: PersonalInfo | null;
  summary?: string | null;
};

// TODO: This patch contract currently cannot fully represent work-experience
// create/update/delete semantics. If work experiences are edited individually,
// replace Partial<WorkExperience>[] with explicit operation types or stable-ID
// collection data. personalInfo: null should also be handled explicitly:
// decide whether null means "clear relation" or "disconnect/remove".
export type ResumePatch = {
  title?: string;
  personalInfo?: Partial<PersonalInfo> | null;
  summary?: string | null;
  workExperiences?: Partial<WorkExperience>[];
};

export type ResumeStyle = {
  font?: string;
  primaryColor?: string;
};
