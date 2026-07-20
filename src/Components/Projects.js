import React from "react";
import {
  Box,
  Heading,
  Text,
  Button,
  SimpleGrid,
  VStack,
} from "@chakra-ui/react";

const Projects = () => {
  return (
    <Box id="projects" p={10}>
      <Heading textAlign="center" color="cyan.400" mb={10}>
        My Projects
      </Heading>

      <SimpleGrid columns={[1, 2]} spacing={8}>

        <Box p={6} shadow="lg" borderRadius="lg" borderWidth="1px">
          <VStack align="start">
            <Heading size="md">🚀 Studify</Heading>

            <Text>
              AI-powered student learning platform with study planner,
              resume builder, interview preparation and skill courses.
            </Text>

            <Button
              colorScheme="blue"
              onClick={() =>
                window.open("https://github.com/yourusername/studify")
              }
            >
              GitHub
            </Button>
          </VStack>
        </Box>

        <Box p={6} shadow="lg" borderRadius="lg" borderWidth="1px">
          <VStack align="start">
            <Heading size="md">👩 SheCare</Heading>

            <Text>
              Women's safety application with SOS Alert,
              Trip Sharing and Period Tracker.
            </Text>

            <Button
              colorScheme="green"
              onClick={() =>
                window.open("https://github.com/yourusername/shecare")
              }
            >
              GitHub
            </Button>
          </VStack>
        </Box>

      </SimpleGrid>
    </Box>
  );
};

export default Projects;