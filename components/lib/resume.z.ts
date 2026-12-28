import { z } from "zod";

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

export const resumeSchema = z.object({
  title: z.string().min(1, "Title is required."),
  workExperiences: workExperiencesSchema,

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

export type ResumeFormValues = z.infer<typeof resumeSchema>;
export type ResumePatch = z.infer<typeof resumePatchSchema>;
export type CreateResumeBody = z.infer<typeof createResumeSchema>;
export type UpdateResumeBody = z.infer<typeof updateResumeSchema>;
export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type WorkExperience = z.infer<typeof workExperienceSchema>;
export type WorkExperiences = z.infer<typeof workExperiencesSchema>;
