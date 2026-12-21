"use client";

import { useResumeStore } from "@/components/lib/resume.store";
import {
  ResumeFormValues,
  resumePatchSchema,
  workExperiencesSchema,
} from "@/components/lib/resume.z";
import { RefObject, useCallback, useEffect, useRef, useState } from "react";
import { useForm, useFormContext, useWatch } from "react-hook-form";
import { uuid } from "zod";

type SaveStatus = "saving" | "saved" | "error";

export function AutoSave() {
  const resume = useResumeStore((s) => s.resume);
  const setResume = useResumeStore((s) => s.setResume);
  const [status, setStatus] = useState<SaveStatus>("saved");

  // const values = useWatch({ control });
  const {
    control,
    getValues,
    formState: { isDirty, dirtyFields },
  } = useFormContext<ResumeFormValues>();

  const values = useWatch({ control });

  const timeoutRef = useRef<null | ReturnType<typeof setTimeout>>(null);

  function useAutoSave(ref: RefObject<NodeJS.Timeout | null>, delay = 1000) {
    // Cancel previous timer
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Schedule a new save
    timeoutRef.current = setTimeout(() => {
      console.log("debounced value", values);
      setStatus("saving");
      // TODO: Build and validate a dirty-field patch here instead of validating
      // all watched values against a full resume schema or patching the store
      // from the entire form snapshot. Omit absent JSON fields; only send fields
      // that changed.
      // const result = resumePatchSchema.safeParse(values);

      // if (!result.success) {
      //   return;
      // }

      setResume((prev) => {
        if (!prev) return prev;

        // TODO: Before merging/store updates, decide whether autosave should
        // update the store optimistically or only after the server action
        // succeeds. Avoid reset loops caused by store updates flowing into RHF.
        const patch = values;
        const workExperiencesResult =
          patch.workExperiences === undefined
            ? null
            : workExperiencesSchema.safeParse(patch.workExperiences);

        // TODO: Work-experience partial objects are not sufficient for
        // create/update/delete intent. Replace this merge with the chosen
        // collection operation model.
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
          ...(workExperiencesResult?.success
            ? {
                workExperiences: workExperiencesResult.data.map((obj) => ({
                  ...obj,
                  id: uuid(),
                })),
              }
            : {}),
        };
      });

      setStatus("saved");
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

    useAutoSave(timeoutRef);
  }, [isDirty, values]);
  // const initialRef = useRef<Resume | undefined | null>(resume);

  return null;
}
