"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { CreateResumeData } from "@/types/resume";
import { safeParse } from "zod";
import { ResumePatch, resumePatchSchema } from "./resume.z";
import { recursiveFn, pickUpdatableFields } from "../helpers/functions";
import { Prisma } from "@prisma/client";

// TODO: Consolidate the section-specific autosave actions below into one
// updateResume(resumeId, patch) action. The patch should contain only changed
// fields, and the server should authenticate and verify resume ownership.
export async function createResumeAction(data: CreateResumeData) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const resume = await prisma.resume.create({
    data: {
      userId: session.user.id,
      title: data.title,
      workExperiences:
        data.workExperiences === undefined
          ? undefined
          : (JSON.parse(
              JSON.stringify(data.workExperiences),
            ) as Prisma.InputJsonValue),
      personalInfo: data.personalInfo ?? undefined,
      summary: data.summary,
    },
  });

  redirect(`/resume/${resume.id}`);
}
export async function updateResumeAction(resumeId: string, patch: ResumePatch) {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("No active session.");
  }

  const validatedPatch = resumePatchSchema.safeParse(patch);

  if (!validatedPatch.success) {
    return {
      success: false,
      error: "Invalid resume data.",
      code: "VALIDATION_ERROR",
    };
  }

  try {
    const resume = await prisma.resume.findFirst({
      where: {
        id: resumeId,
        userId: session.user.id,
      },
    });

    if (!resume) {
      throw new Error("Could not find resume.");
    }

    const existingResumeData = {
      title: resume.title,
      personalInfo: resume.personalInfo,
      workExperiences: resume.workExperiences,
      summary: resume.summary,
    };

    const mergedData = recursiveFn(existingResumeData, patch);

    const prismaQualifiedData: Prisma.ResumeUpdateInput = {
      title: mergedData.title as string,
      personalInfo: mergedData.personalInfo as Prisma.InputJsonValue,
      workExperiences: mergedData.workExperiences as Prisma.InputJsonValue,
      summary: mergedData.summary as string | null,
    };

    const updatedResumeResponse = await prisma.resume.update({
      where: {
        id: resume?.id,
        userId: session?.user?.id,
      },
      data: {
        ...prismaQualifiedData,
      },
    });

    return updatedResumeResponse;
  } catch (error) {
    console.error("Failed to update resume:", error);

    return {
      success: false,
      error: "Failed to update resume.",
      code: "UPDATE_FAILED",
    };
  }
}

// TODO: This is one of the section-specific actions. For autosave, consider
// removing it in favor of updateResume(resumeId, patch). Keep this only if
// callers need an intentionally separate personal-info operation.
// Before moving the Prisma call: validate the patch, authenticate, verify
// ownership, and handle relation upsert/disconnect semantics explicitly.
// export async function updatePersonalInfo(
//   resumeId: string,
//   patch: PersonalInfo,
// ) {
//   const session = await auth();

//   if (!session?.user?.id) {
//     throw new Error("Not authenticated");
//   }

//   const resume = await prisma.resume.findFirst({
//     where: {
//       id: resumeId,
//       userId: session.user.id,
//     },
//   });

//   if (!resume) {
//     throw new Error("Resume not found");
//   }

//   const updated = await prisma.resume.update({
//     where: {
//       id: resume.id,
//     },
//     data: {
//       personalInfo: {
//         upsert: {
//           create: patch,
//           update: patch,
//         },
//       },
//     },
//     include: {
//       personalInfo: true,
//     },
//   });

//   revalidatePath(`/resume/${resumeId}`);

//   return updated;
// }

// TODO: Replace or wrap this in updateResume(resumeId, patch) if it is only
// used for autosave. The patch should use { summary: value } rather than a
// separate positional string argument when possible.
// export async function updateSummary(resumeId: string, patch: string) {
//   const session = await auth();

//   if (!session?.user?.id) {
//     throw new Error("Not authenticated");
//   }

//   const resume = await prisma.resume.findFirst({
//     where: {
//       id: resumeId,
//       userId: session.user.id,
//     },
//   });

//   if (!resume) {
//     throw new Error("Resume not found");
//   }

//   const updated = await prisma.resume.update({
//     where: { id: resume.id },
//     data: {
//       summary: patch,
//     },
//   });

//   return updated;
// }

// TODO: Decide whether work-experience autosave means a full collection
// replacement or create/update/delete operations. deleteMany + create is
// appropriate only for a complete-collection replacement and will remove
// records/IDs that are not included. For partial/ID-based updates, use explicit
// create/update/delete operations instead of Partial<WorkExperience>[].
// export async function updateWorkExperience(
//   resumeId: string,
//   patch: WorkExperience[],
// ) {
//   const session = await auth();

//   if (!session?.user?.id) {
//     throw new Error("Not authenticated");
//   }

//   const resume = await prisma.resume.findFirst({
//     where: {
//       id: resumeId,
//       userId: session.user.id,
//     },
//   });

//   if (!resume) {
//     throw new Error("Resume not found");
//   }

//   const updated = await prisma.resume.update({
//     where: {
//       id: resume.id,
//     },
//     data: {
//       workExperiences: {
//         deleteMany: {},
//         create: patch,
//       },
//     },
//     include: {
//       workExperiences: true,
//     },
//   });

//   revalidatePath(`/resume/${resumeId}`);

//   return updated;
// }
