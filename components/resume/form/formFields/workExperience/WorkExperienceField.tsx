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
import { WorkExperience } from "@/components/lib/resume.z";
import { useResumeStore } from "@/components/lib/resume.store";
import { UUID } from "crypto";

const MotionFlex = motion(Flex);

const WorkExperienceField = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const params = useParams();
  const resumeId = params.id as string;
  const [trigger, setTrigger] = useState<boolean>(false);
  const saveToastId = "experience-save";
  const resume = useResumeStore((s) => s.resume);
  const setResume = useResumeStore((s) => s.setResume);
  const workExperiences = resume?.workExperiences;

  const handleSubmit = async (d: WorkExperience) => {
    // if (d.jobTitle?.length === 0) {
    //   console.error("Job title needed");
    //   setTrigger(false);
    //   return;
    // }
    try {
      toaster.create({
        id: saveToastId,
        title: "Saving",
        type: "loading",
      });

      const dataWithId = { ...d, id: uuid() };

      // await updateResumeData(resumeId, {
      // workExperience: [...workExperiences, dataWithId],
      // });

      toaster.update(saveToastId, {
        title: "Saved",
        type: "success",
      });
    } catch (error) {
      toaster.create({
        title: "Failed to save",
        description:
          error instanceof Error ? error.message : "Something went wrong",
        type: "error",
      });
      console.error(
        error instanceof Error ? error.message : "Something went wrong",
      );
    }

    setIsCreating(false);
    setTrigger(false);
  };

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
          <ExperienceForm />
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
            onClick={() => {
              setResume((prev) => {
                if (!prev) return prev;
                return {
                  ...prev,
                  workExperiences: [
                    ...(prev.workExperiences ?? []),
                    {
                      id: crypto.randomUUID() as UUID,
                    },
                  ],
                };
              });
              // setIsCreating((prev) => !prev);
            }}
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
