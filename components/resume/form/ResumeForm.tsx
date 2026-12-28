import { Flex } from "@chakra-ui/react";
import PersonalInfoField from "./formFields/PersonalInfoField";
import SummaryField from "./formFields/SummaryField";
import WorkExperienceField from "./formFields/workExperience/WorkExperienceField";
import { useResumeStore } from "@/components/lib/resume.store";
import { FormProvider, useForm } from "react-hook-form";
import { ResumeFormValues, resumeSchema } from "@/components/lib/resume.z";
import { useEffect, useRef } from "react";
import { AutoSave } from "./components/AutoSave";
import { zodResolver } from "@hookform/resolvers/zod";

const ResumeEditor = () => {
  const hasInitializedForm = useRef(false);
  const resume = useResumeStore((s) => s.resume);

  // TODO: Use default values in useForm rather than leaving the form
  // uncontrolled. Normalize the loaded resume at this boundary:
  // personalInfo: resume?.personalInfo ?? { firstName: "" },
  // summary: resume?.summary ?? "",
  // workExperiences: resume?.workExperiences ?? [],
  // title: resume?.title ?? "".
  // const emptyResume: ResumeFormValues = {
  //   title: "",
  //   personalInfo: {
  //     firstName: "",
  //     lastName: "",
  //     email: "",
  //     phone: "",
  //   },
  //   summary: "",
  //   workExperiences: [],
  // };

  const form = useForm<ResumeFormValues>({
    // TODO: Decide whether resolver validation is for final submit or for
    // live editor validation. Full resumeSchema validation is not partial
    // autosave validation; use a patch/section schema for draft saves.
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      title: resume?.title ?? "",
      personalInfo: {
        firstName: resume?.personalInfo?.firstName ?? "",
        lastName: resume?.personalInfo?.lastName ?? "",
        email: resume?.personalInfo?.email ?? "",
        phone: resume?.personalInfo?.phone ?? "",
      },
      summary: resume?.summary ?? "",
      workExperiences: resume?.workExperiences ?? [],
    },
    mode: "onBlur",
  });

  const { reset } = form;

  // TODO: If reset(resume) is needed after store updates, normalize nulls and
  // guard against resetting while the user is editing/autosaving. Resetting can
  // replace dirty/touched RHF state and interfere with validation.
  // const { reset } = form;

  useEffect(() => {
    if (!resume || hasInitializedForm.current) {
      return;
    }
    reset(resume);
    hasInitializedForm.current = true;
  }, [resume, reset]);

  return (
    <FormProvider {...form}>
      <Flex
        className="resume-builder-editor"
        minH="0"
        overflowY="auto"
        p="16px"
        height="100%"
        bg="#FFFFFF"
        flex={1}
        borderRight="solid 1px #E2E8F0"
        flexDir="column"
        gap="20px"
      >
        <PersonalInfoField />
        <SummaryField />
        <WorkExperienceField />
        <AutoSave />
      </Flex>
    </FormProvider>
  );
};

export default ResumeEditor;
