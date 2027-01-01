"use client";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { signOut, useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";

const InProgressBar = () => {
  const router = useRouter();
  const { status } = useSession();
  const pathName = usePathname();

  return (
    <Flex
      px="20px"
      py="10px"
      w="100vw"
      h="50px"
      alignItems="center"
      //   position="fixed"
      justifyContent="space-between"
      borderBottom="solid 1px grey"
      // zIndex={10}
      bg="#0f2ecade"
      color="white"
      textAlign="center"
      fontWeight="bold"
    >
      <Box width="100%">
        🚧 WORK IN PROGRESS — This project is actively being developed. Some
        features may be incomplete or change over time.
      </Box>
      {/* <Flex
        justifyContent="space-between"
        width="100%"
        position="absolute"
        alignItems="center"
        left="0"
      >
        <Box
          width="70px"
          height="50px"
          flexShrink={0}
          backgroundImage="repeating-linear-gradient(135deg, white 0px, white 6px, transparent 6px, transparent 14px)"
        />
        <Box
          width="70px"
          height="50px"
          flexShrink={0}
          backgroundImage="repeating-linear-gradient(135deg, white 0px, white 6px, transparent 6px, transparent 14px)"
        />
      </Flex> */}
    </Flex>
  );
};

export default InProgressBar;
