import { z } from "zod";

// TODO: Align required/optional fields intentionally. Work-experience fields
// used in a draft may be optional in the UI, but final submit validation can
// use stricter schemas derived from these base schemas.
export const workExperienceSchema = z.object({
  id: z.uuid(),
  jobTitle: z.string().min(1, "A job title is reqiured."),
  company: z.string().optional(),
  description: z.string().optional(),
  location: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export const workExperiencesSchema = z.array(workExperienceSchema);

export const personalInfoSchema = z.object({
  firstName: z.string().min(1, "First name is required."),
  lastName: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  profession: z.string().optional(),
});

// TODO: This is a final resume schema and should not be used for partial
// autosave. Split editor/form values, persisted entity values, and create/update
// contracts where their nullability/requiredness differs.
export const resumeSchema = z.object({
  title: z.string().min(1, "Title is required."),
  workExperiences: workExperiencesSchema,
  // TODO: For the editor, normalize Prisma null into an object/default values
  // instead of making the nested form nullable. A nullable relation makes
  // `personalInfo.firstName` harder to validate as a normal required form field.
  personalInfo: personalInfoSchema.nullable(),
  summary: z.string().nullable(),
});

export const createResumeSchema = resumeSchema;

export const updateResumeSchema = resumeSchema.extend({
  id: z.string(),
});

export const workExperiencePatchSchema = workExperienceSchema.partial().extend({
  id: z.uuid(),
  jobTitle: z.string().min(1, "A job title is required."),
});

export const resumePatchSchema = z.object({
  title: z.string().optional(),
  workExperiences: z.array(workExperiencePatchSchema).optional(),
  personalInfo: personalInfoSchema.partial().optional(),
  summary: z.string().nullable().optional(),
});

// TODO: Prefer Zod-inferred names for form/API types instead of maintaining
// parallel hand-written versions. ResumeFormValues should describe RHF values;
// ResumeEntity should describe persisted/application data.
export type ResumeFormValues = z.infer<typeof resumeSchema>;
export type ResumePatch = z.infer<typeof resumePatchSchema>;
export type CreateResumeBody = z.infer<typeof createResumeSchema>;
export type UpdateResumeBody = z.infer<typeof updateResumeSchema>;
export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type WorkExperience = z.infer<typeof workExperienceSchema>;
export type WorkExperiences = z.infer<typeof workExperiencesSchema>;
