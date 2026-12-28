"use client";

import { ResumeFormValues } from "@/components/lib/resume.z";
import { WorkExperience } from "@/types/resume";
import { Field, Flex, Input, NumberInput, Stack } from "@chakra-ui/react";
import React, { useEffect } from "react";
import {
  useFieldArray,
  useForm,
  useFormContext,
  useWatch,
} from "react-hook-form";
import ExperienceBox from "./ExperienceBox";

const ExperienceForm = () => {
  const { control } = useFormContext<ResumeFormValues>();

  const {
    fields: experiences,
    append,
    remove,
  } = useFieldArray({
    control,
    name: "workExperiences",
  });

  return (
    <Stack width="100%" gap="20px">
      {experiences.map((experience, index) => {
        return <ExperienceBox key={experience.id} index={index} />;
      })}
    </Stack>
  );
};

export default ExperienceForm;
