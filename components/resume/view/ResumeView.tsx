"use client";

import { Box, Heading, Stack, Text } from "@chakra-ui/react";
import { useResumeStore } from "@/components/lib/resume.store";
import PersonalInfo from "./components/PersonalInfo";

const formatDate = (value?: string) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(date);
};

const ResumeView = () => {
  const resume = useResumeStore((s) => s.resume);
  const summary = resume?.summary?.trim();
  const workExperiences = resume?.workExperiences ?? [];

  return (
    <Stack
      height="100%"
      width="816px"
      minHeight="1056px"
      flex={2}
      p="48px"
      bg="#fff"
      boxShadow="0px 10px 40px -10px rgba(0, 0, 0, 0.1)"
      gap="28px"
      overflowY="auto"
      color="#1F2937"
    >
      <PersonalInfo />

      {summary && (
        <Box>
          <Heading
            as="h2"
            size="sm"
            textTransform="uppercase"
            letterSpacing="wide"
            mb="8px"
            color="#1F2937"
          >
            Professional Summary
          </Heading>
          <Text whiteSpace="pre-wrap" lineHeight="1.6" fontSize="sm">
            {summary}
          </Text>
        </Box>
      )}

      {workExperiences.length > 0 && (
        <Box>
          <Heading
            as="h2"
            size="sm"
            textTransform="uppercase"
            letterSpacing="wide"
            mb="16px"
            color="#1F2937"
          >
            Work Experience
          </Heading>

          <Stack gap="20px">
            {workExperiences.map((experience) => {
              const dates = [
                formatDate(experience.startDate),
                experience.endDate ? formatDate(experience.endDate) : "Present",
              ].filter(Boolean);

              return (
                <Box key={experience.id}>
                  <Heading as="h3" size="sm" mb="2px">
                    {experience.jobTitle || "Job Title"}
                  </Heading>

                  <Text fontSize="sm" fontWeight="semibold" color="#4F46E5">
                    {[experience.company, experience.location]
                      .filter(Boolean)
                      .join(" · ")}
                  </Text>

                  {dates.length > 0 && (
                    <Text fontSize="xs" color="#64748B" mt="2px" mb="8px">
                      {dates.join(" – ")}
                    </Text>
                  )}

                  {experience.description?.trim() && (
                    <Text
                      fontSize="sm"
                      lineHeight="1.6"
                      whiteSpace="pre-wrap"
                    >
                      {experience.description}
                    </Text>
                  )}
                </Box>
              );
            })}
          </Stack>
        </Box>
      )}
    </Stack>
  );
};

export default ResumeView;
