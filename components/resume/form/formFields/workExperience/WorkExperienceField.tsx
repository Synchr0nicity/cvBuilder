"use client";
import { Button, Flex, Stack } from "@chakra-ui/react";
import { useMemo, useState } from "react";
import DraggableHeader from "../../components/FieldHeader";
import { motion } from "framer-motion";
import { v4 as uuid } from "uuid";
import ExperienceBox from "./ExperienceBox";
import ExperienceForm from "./ExperienceForm";
import { toaster } from "@/components/ui/toaster";
import { useParams } from "next/navigation";
import {
  ResumeFormValues,
  WorkExperience,
  WorkExperiences,
} from "@/components/lib/resume.z";
import { useResumeStore } from "@/components/lib/resume.store";
import { UUID } from "crypto";
import { useFieldArray, useFormContext } from "react-hook-form";

const MotionFlex = motion(Flex);

const WorkExperienceField = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const saveToastId = "experience-save";
  const setResume = useResumeStore((s) => s.setResume);
  const { control } = useFormContext<ResumeFormValues>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "workExperiences",
  });

  const handleAddExperience = () => {
    const newExperience = { id: crypto.randomUUID() as UUID, jobTitle: "" };

    append(newExperience);
  };

  const experiences = fields.map((field) => {
    return { ...field, id: field.id as UUID };
  });
  return (
    <Flex
      className="formField-container"
      w="100%"
      flexDir="column"
      border="solid 1px #E2E8F0"
      borderRadius="12px"
    >
      <DraggableHeader
        setIsCollapsed={setIsCollapsed}
        isCollapsed={isCollapsed}
        icon="fa-solid fa-briefcase"
        section="Work Experience"
      />
      <MotionFlex
        flexDir="column"
        gap="16px"
        initial={false}
        animate={{
          height: isCollapsed ? 0 : "auto",
          opacity: isCollapsed ? 0 : 1,
          padding: isCollapsed ? 0 : "16px",
        }}
        transition={{
          duration: 0.085,
        }}
        overflow="hidden"
      >
        {/* {isCreating && (
          <ExperienceForm trigger={trigger} onSubmit={handleSubmit} />
        )} */}
        {/* <ExperienceBox experience={undefined} /> */}
        <Flex w="100%" height="100%">
          <ExperienceForm experiences={experiences} remove={remove} />
        </Flex>

        <Flex alignItems="center" width="100%" gap="8px">
          <Button
            bg="
                    #F4F6F84D"
            border="solid 1px #E2E8F0"
            borderRadius="8px"
            flex={1}
            color="#64748B"
            fontWeight="500"
            _hover={{ bg: "#F4F6F8" }}
            onClick={handleAddExperience}
          >
            <Flex alignItems="center" justifyContent="center" gap="8px">
              <i className="fa-solid fa-plus"></i> Add Experience
            </Flex>
          </Button>
          {/* {isCreating && (
            <Button
              bg="
                    #329f26"
              border="solid 1px #E2E8F0"
              borderRadius="8px"
              flex={1}
              color="white"
              fontWeight="500"
              _hover={{ bg: "#25721b" }}
              onClick={() => {
                setTrigger((prev) => !prev);
              }}
            >
              <Flex alignItems="center" justifyContent="center" gap="8px">
                Save
              </Flex>
            </Button>
          )} */}
        </Flex>
      </MotionFlex>
    </Flex>
  );
};

export default WorkExperienceField;
