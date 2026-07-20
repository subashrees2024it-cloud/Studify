import React from "react";
import Projects from "./Components/Projects";
import {
  VStack,
  Flex,
  Heading,
  Spacer,
  IconButton,
  useColorMode,
} from "@chakra-ui/react";

import {
  FaSun,
  FaMoon,
  FaInstagram,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import Header from "./Components/Header";
import Profile from "./Components/Profile";
import Social from "./Components/Social";

function App() {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";

  return (
    <VStack p={5}>
      <Flex w="100%" align="center">
        <Heading ml={8} size="md" fontWeight="semibold" color="cyan.400">
          TspsRam Parasuram
        </Heading>

        <Spacer />

        <IconButton
          aria-label="LinkedIn"
          icon={<FaLinkedin />}
          isRound
          onClick={() => window.open("https://www.linkedin.com")}
        />

        <IconButton
          ml={2}
          aria-label="Instagram"
          icon={<FaInstagram />}
          isRound
          onClick={() => window.open("https://www.instagram.com")}
        />

        <IconButton
          ml={2}
          aria-label="GitHub"
          icon={<FaGithub />}
          isRound
          onClick={() => window.open("https://github.com")}
        />

        <IconButton
          ml={8}
          aria-label="Toggle Theme"
          icon={isDark ? <FaSun /> : <FaMoon />}
          isRound
          onClick={toggleColorMode}
        />
      </Flex>

      <Header />
      <Social />
      <Profile />
      <Projects />
    </VStack>
  );
}

export default App;