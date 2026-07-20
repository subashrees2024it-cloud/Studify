import React from "react";
import {
  Stack,
  Circle,
  Flex,
  Box,
  Text,
  Button,
  Image,
  useColorMode,
  useMediaQuery,
} from "@chakra-ui/react";

const Header = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  const [isNotSmallerScreen] = useMediaQuery("(min-width: 600px)");

  return (
    <Stack>
      {isNotSmallerScreen && (
        <Circle
          position="absolute"
          bg="blue.100"
          opacity="0.1"
          w="300px"
          h="300px"
          alignSelf="flex-end"
        />
      )}

      <Flex
        direction={isNotSmallerScreen ? "row" : "column"}
        p={isNotSmallerScreen ? "32" : "8"}
        alignSelf="flex-start"
        align="center"
        justify="space-between"
      >
        <Box mt={isNotSmallerScreen ? 0 : 16}>
          {/* Greeting */}
          <Text fontSize="5xl" fontWeight="semibold">
            Hi, I am
          </Text>

          {/* Subashree */}
          <Text
            fontSize="7xl"
            fontWeight="bold"
            bgGradient="linear(to-r, cyan.400, purple.500)"
            bgClip="text"
          >
            Subashree
          </Text>

          {/* Your Role */}
          <Text
            fontSize="3xl"
            fontWeight="bold"
            color="blue.400"
            mt={2}
          >
            Full Stack Developer
          </Text>

          {/* About */}
          <Text color={isDark ? "gray.200" : "gray.500"} mt={4}>
            Passionate Full Stack Developer skilled in React, Java, Python,
            HTML, CSS, JavaScript, and SQL. I love building modern, responsive,
            and user-friendly web applications.
          </Text>

          {/* Button */}
          <Button mt={8} colorScheme="blue">
            View Project
          </Button>
        </Box>

        <Image
          alignSelf="center"
          mt={isNotSmallerScreen ? "0" : "12"}
          mb={isNotSmallerScreen ? "0" : "12"}
          borderRadius="full"
          boxShadow="lg"
          boxSize="300px"
          src="/profile.jpg"
          alt="Subashree"
        />
      </Flex>
    </Stack>
  );
};

export default Header;