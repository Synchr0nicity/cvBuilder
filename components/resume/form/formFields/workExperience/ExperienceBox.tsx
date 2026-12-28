"use client";

import { deleteWorkExperience } from "@/components/lib/actions";
import { useResumeStore } from "@/components/lib/resume.store";
import { ResumeFormValues } from "@/components/lib/resume.z";
import { useModalStore } from "@/stores/modal.store";
import { ResumeData, WorkExperience } from "@/types/resume";
import {
  Box,
  Field,
  Flex,
  Heading,
  Input,
  Stack,
  Text,
  Textarea,
} from "@chakra-ui/react";
import {
  useFieldArray,
  UseFieldArrayRemove,
  useFormContext,
} from "react-hook-form";

const ExperienceBox = ({
  index,
  remove,
}: {
  index: number;
  remove: UseFieldArrayRemove;
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ResumeFormValues>();

  const openModal = useModalStore((s) => s.openModal);
  // const onClose = useModalStore((s) => s.closeModal);

  const resume = useResumeStore((s) => s.resume);
  const setResume = useResumeStore((s) => s.setResume);

  //  jobTitle: z.string(),
  //   company: z.string(),
  //   description: z.string(),
  //   location: z.string().optional(),
  //   startDate: z.string().optional(),
  //   endDate: z.string().optional(),

  const handleDelete = async () => {
    const prevResume = structuredClone(resume);
    try {
      const result = await deleteWorkExperience(
        resume as ResumeData,
        (resume?.workExperiences ?? [])[index].id,
      );
      console.log("Successfully deleted experience.", result);
      remove(index);
      setResume((prev) => {
        if (!prev) return prev;
        const workExperiences = prev.workExperiences ?? [];
        return {
          ...prev,
          workExperiences: [
            ...workExperiences.filter(
              (experience) => experience.id !== workExperiences[index].id,
            ),
          ],
        };
      });
      // onClose();
      // return { success: true, data: result };
    } catch (error) {
      setResume(prevResume);
      throw new Error("Failed to delete experience.");
      // return { success: false, error: error };
    }
  };

  return (
    <Flex
      bg="
                    #F4F6F84D"
      border="solid 1px #E2E8F0"
      borderRadius="8px"
      width="100%"
      color="black"
      flexDir="column"
      gap="4px"
      p="12px"
    >
      <Flex w="100%" justifyContent="space-between" alignItems="center">
        <Box color="#E2E8F0" mb="10px">
          <i className="fa-solid fa-grip-vertical"></i>
        </Box>
        <Heading>
          {resume && resume.workExperiences
            ? resume.workExperiences[index]
              ? resume.workExperiences[index].jobTitle
              : undefined
            : undefined}
        </Heading>
        <Flex
          onClick={(e) => {
            e.stopPropagation();
            openModal("delete", {
              onDelete: handleDelete,
              modalTitle: "Are you sure you want to delete this experience?",
            });
            // setOpen(true);
          }}
          cursor="pointer"
          color="gray"
          _hover={{ color: "#ee1111" }}
        >
          <i className="fa-solid fa-trash fa-sm"></i>
        </Flex>
      </Flex>
      <Field.Root width="100%">
        <Flex width="100%" alignItems="center" justifyContent="space-between">
          <Field.Label fontSize="11px" fontWeight="500" color="#64748B">
            Job Title
          </Field.Label>
          {/* {error.password && (
                              <Text mb="0" fontSize="12px" color="red">
                                {error.password}
                              </Text>
                            )} */}
        </Flex>

        <Input
          {...register(`workExperiences.${index}.jobTitle`)}
          bg="
                #F4F6F8"
          border="solid 1px #E2E8F0"
          borderRadius="8px"
          width="100%"
          color="black"
          type={"text"}
          placeholder="Lead UI/UX Designer"
        />
      </Field.Root>
      <Flex alignItems="center" gap="16px">
        <Field.Root width="100%">
          <Flex width="100%" alignItems="center" justifyContent="space-between">
            <Field.Label fontSize="11px" fontWeight="500" color="#64748B">
              Company
            </Field.Label>
            {/* {error.password && (
                              <Text mb="0" fontSize="12px" color="red">
                                {error.password}
                              </Text>
                            )} */}
          </Flex>

          <Input
            {...register(`workExperiences.${index}.company`)}
            bg="
                #F4F6F8"
            border="solid 1px #E2E8F0"
            borderRadius="8px"
            width="100%"
            color="black"
            type={"text"}
            placeholder="TechCorp Solutions"
          />
        </Field.Root>
        <Field.Root width="100%">
          <Flex width="100%" alignItems="center" justifyContent="space-between">
            <Field.Label fontSize="11px" fontWeight="500" color="#64748B">
              Location
            </Field.Label>
          </Flex>

          <Input
            {...register(`workExperiences.${index}.location`)}
            bg="
                #F4F6F8"
            border="solid 1px #E2E8F0"
            borderRadius="8px"
            width="100%"
            color="black"
            type={"text"}
            placeholder="San Francisco, CA"
          />
        </Field.Root>
      </Flex>
      <Field.Root width="100%">
        <Flex width="100%" alignItems="center" justifyContent="space-between">
          <Field.Label fontSize="11px" fontWeight="500" color="#64748B">
            Description
          </Field.Label>
        </Flex>

        <Textarea
          {...register(`workExperiences.${index}.description`)}
          bg="
                #F4F6F8"
          border="solid 1px #E2E8F0"
          borderRadius="8px"
          width="100%"
          color="black"
          placeholder="Moving boxes at a high rate faster than robot compettiros using plexiglass armor."
        />
      </Field.Root>

      <Flex alignItems="center" gap="16px">
        <Field.Root width="100%">
          <Stack
            width="100%"
            // alignItems="center"
            // justifyContent="space-between"
          >
            <Field.Label fontSize="11px" fontWeight="500" color="#64748B">
              Start Date
            </Field.Label>
            <Input
              {...register(`workExperiences.${index}.startDate`)}
              bg="
                #F4F6F8"
              border="solid 1px #E2E8F0"
              borderRadius="8px"
              width="100%"
              color="black"
              type={"date"}
              placeholder="San Francisco, CA"
            />
          </Stack>
        </Field.Root>
        <Field.Root width="100%">
          <Stack
            width="100%"
            // alignItems="center"
            // justifyContent="space-between"
          >
            <Field.Label fontSize="11px" fontWeight="500" color="#64748B">
              End Date
            </Field.Label>
            <Input
              {...register(`workExperiences.${index}.endDate`)}
              bg="
                #F4F6F8"
              border="solid 1px #E2E8F0"
              borderRadius="8px"
              width="100%"
              color="black"
              type={"date"}
              placeholder="San Francisco, CA"
            />
          </Stack>
        </Field.Root>
      </Flex>
    </Flex>
  );
};

export default ExperienceBox;
