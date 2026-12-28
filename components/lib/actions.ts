"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { CreateResumeData, ResumeData } from "@/types/resume";
import { safeParse } from "zod";
import { ResumePatch, resumePatchSchema } from "./resume.z";
import { recursiveFn, pickUpdatableFields } from "../helpers/functions";
import { Prisma, Resume } from "@prisma/client";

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

    return { success: true, data: updatedResumeResponse };
  } catch (error) {
    console.error("Failed to update resume:", error);

    return {
      success: false,
      error: "Failed to update resume.",
      code: "UPDATE_FAILED",
    };
  }
}

export async function deleteResume(resumeId: string) {
  const session = await auth();
  if (!session?.user.id) {
    redirect("/login");
  }

  try {
    const response = await prisma.resume.delete({
      where: {
        user: { id: session.user.id },
        id: resumeId,
      },
    });

    return { success: true, data: response };
  } catch (error) {
    console.log("Failed to delete resume.", error);
    return {
      success: false,
      error: error,
    };
  }
}

export async function deleteWorkExperience(
  prevResume: ResumeData,
  workExperienceId: string,
) {
  const session = await auth();
  if (!session?.user.id) {
    redirect("/login");
  }

  // const resume = await prisma.resume.findFirst({
  //   where: {
  //     user: { id: session.user.id },
  //     id: prevResume.id,
  //   },
  // });

  // if(!resume){
  //   throw new Error("Could not find resume.")
  // };

  const cleanedWorkExperiences = prevResume.workExperiences?.filter(
    (experience) => experience.id !== workExperienceId,
  );

  const cleanedResume = {
    personalInfo: { ...prevResume.personalInfo },
    summary: prevResume.summary,
    title: prevResume.title,
    workExperiences: cleanedWorkExperiences,
  };

  // (Array.isArray(prevResume.workExperiences) ? prevResume.workExperiences : []).filter((experience) => {
  //   if(!experience){return};
  //   if(typeof experience === "object" && !Array.isArray(experience) && experience.id !== workExperienceId){
  //     return experience
  //   }}
  // )

  // const cleanedResume = {...resume, workExperiences: [...cleanedWorkExperiences]}

  try {
    const response = await prisma.resume.update({
      where: {
        user: { id: session.user.id },
        id: prevResume.id,
      },
      data: cleanedResume,
    });

    return { success: true, data: response };
  } catch (error) {
    console.log("Failed to delete resume.", error);
    return {
      success: false,
      error: error,
    };
  }
}
