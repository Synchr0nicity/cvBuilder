"use client";
import { Flex, Heading, Button } from "@chakra-ui/react";
import { createResumeAction, deleteResume } from "../../lib/actions";
import ResumeCard from "./ResumeCard";
import { ResumeData } from "@/types/resume";
import { useEffect, useState } from "react";
import { Resume } from "@prisma/client";
import { useResumeStore } from "@/components/lib/resume.store";

const Dashboard = ({ resumes }: { resumes: ResumeData[] }) => {
  const setCachedResumes = useResumeStore((s) => s.setResumes);
  const cachedResumes = useResumeStore((s) => s.resumes);

  useEffect(() => {
    if (!resumes) {
      return;
    }
    setCachedResumes(resumes);
  }, [resumes]);

  const [loading, setLoading] = useState(false);

  const handleDelete = async (resumeId: string) => {
    setLoading(true);
    try {
      const result = await deleteResume(resumeId);

      if (result.success) {
        setCachedResumes((prev) => {
          return [...prev].filter((resume) => resume.id !== resumeId);
        });
        console.log("Resume deleted!");
      } else {
        console.error(result.error);
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <Flex width="100%" height="100%" mt="100px" justifyContent="center">
      <Flex flexDir="column" gap="24px" alignItems="center">
        <Heading>My Resumes</Heading>
        <Button
          onClick={() =>
            createResumeAction({
              title: "Testio",
              workExperiences: [],
              personalInfo: {
                firstName: "Dominic",
                lastName: "Abbott",
                phone: "6034569789",
              },
              summary: "I am a hard working bastard",
            })
          }
        >
          Create Resume
        </Button>
        <Flex width="100%" gap="10px">
          {cachedResumes.map((resume) => {
            return (
              <ResumeCard
                key={resume.id}
                resume={resume}
                onDelete={() => handleDelete(resume.id)}
              />
            );
          })}
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Dashboard;
