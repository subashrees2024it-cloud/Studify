import React from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  Icon,
  useMediaQuery,
} from "@chakra-ui/react";
import { DiReact, DiNodejsSmall, DiAws } from "react-icons/di";

const Profile = () => {
  const [isNotSmallerScreen] = useMediaQuery("(min-width: 600px)");

  return (
    <Flex
      direction={isNotSmallerScreen ? "row" : "column"}
      w="100%"
      maxWidth={{ base: "100vh", md: "130vh", lg: "130vh", xl: "130vh" }}
    >
      <Box alignSelf="center" px="32" py="16">
        <Heading fontWeight="extrabold" color="cyan.500" size="4xl">
          3+
        </Heading>

        <Text fontSize="2xl" color="gray.400">
          Years of Experience
        </Text>
      </Box>

      <Box alignSelf="center" px="32" py="16">
        <Text fontWeight="bold" fontSize="2xl">
          Product Specialist and Developer, specialised in web app development.
        </Text>

        <Flex
          direction={isNotSmallerScreen ? "row" : "column"}
          mt={8}
        >
          {/* React */}
          <Flex
            rounded="xl"
            direction="column"
            mt={4}
            bg="blue.400"
            h="30vh"
            w="30vh"
            justify="flex-end"
          >
            <Icon color="white" p="4" w="24" h="24" as={DiReact} />

            <Text color="white" p="4" fontSize="xl" fontWeight="semibold">
              React
            </Text>
          </Flex>

          {/* Node.js */}
          <Flex
            rounded="xl"
            direction="column"
            mt={4}
            bg="gray.100"
            h="30vh"
            w="30vh"
            justify="flex-end"
            ml={isNotSmallerScreen ? 4 : 0}
            _hover={{ bg: "teal.400" }}
          >
            <Icon color="black" p="4" w="24" h="24" as={DiNodejsSmall} />

            <Text color="black" p="4" fontSize="xl" fontWeight="semibold">
              Node.js
            </Text>
          </Flex>

          {/* AWS */}
          <Flex
            rounded="xl"
            direction="column"
            mt={4}
            bg="gray.100"
            h="30vh"
            w="30vh"
            justify="flex-end"
            ml={isNotSmallerScreen ? 4 : 0}
            _hover={{ bg: "green.400" }}
          >
            <Icon color="black" p="4" w="24" h="24" as={DiAws} />

            <Text color="black" p="4" fontSize="xl" fontWeight="semibold">
              AWS
            </Text>
          </Flex>
        </Flex>
      </Box>
    </Flex>
  );
};

export default Profile;