"use client";

import { updateResumeAction } from "@/components/lib/actions";
import { useResumeStore } from "@/components/lib/resume.store";
import {
  personalInfoSchema,
  ResumeFormValues,
  resumePatchSchema,
  workExperiencesSchema,
} from "@/components/lib/resume.z";
import { ResumeData } from "@/types/resume";
import { UUID } from "crypto";
import { RefObject, useCallback, useEffect, useRef, useState } from "react";
import { useForm, useFormContext, useWatch } from "react-hook-form";

type SaveStatus = "saving" | "saved" | "error";

export function AutoSave() {
  const resume = useResumeStore.getState().resume;
  const setResume = useResumeStore((s) => s.setResume);
  const [status, setStatus] = useState<SaveStatus>("saved");

  // const values = useWatch({ control });
  const {
    control,
    formState: { isDirty },
  } = useFormContext<ResumeFormValues>();

  const values = useWatch({ control });

  const timeoutRef = useRef<null | ReturnType<typeof setTimeout>>(null);

  function scheduleAutoSave(
    ref: RefObject<NodeJS.Timeout | null>,
    delay = 1000,
  ) {
    // Cancel previous timer
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Schedule a new save
    timeoutRef.current = setTimeout(async () => {
      setStatus("saving");

      const result = resumePatchSchema.safeParse(values);

      if (!result.success) {
        setStatus("error");
        return;
      }

      const validatedData = result.data;

      const patch = {
        ...validatedData,
      };

      const previousResume = structuredClone(resume);

      const validWorkExperiences = [
        ...(patch.workExperiences
          ? patch.workExperiences?.map((experience) => {
              return { ...experience, id: experience.id as UUID };
            })
          : []),
      ];

      setResume((prev) => {
        if (!prev) return prev;

        return {
          ...prev,
          ...(patch.title !== undefined ? { title: patch.title } : {}),
          ...(patch.summary !== undefined ? { summary: patch.summary } : {}),
          ...(patch.personalInfo !== undefined
            ? {
                personalInfo:
                  patch.personalInfo === null
                    ? null
                    : {
                        firstName:
                          patch.personalInfo.firstName ??
                          prev.personalInfo?.firstName ??
                          "",
                        ...prev.personalInfo,
                        ...patch.personalInfo,
                      },
              }
            : {}),
          workExperiences: validWorkExperiences,
        };
      });

      try {
        const result = await updateResumeAction(resume?.id ?? "", patch);

        if (!result.success) {
          throw new Error(result.error);
        }
        setStatus("saved");
        console.log("Updated Resume Successfully.", result);
      } catch (error) {
        setResume(previousResume as ResumeData);
        throw new Error();
      }
    }, delay);
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [timeoutRef]);

  // Cleanup when component unmounts

  useEffect(() => {
    if (!isDirty) return;

    scheduleAutoSave(timeoutRef);
  }, [isDirty, values]);
  // const initialRef = useRef<Resume | undefined | null>(resume);

  return null;
}
