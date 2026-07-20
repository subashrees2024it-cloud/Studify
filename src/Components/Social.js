import React from "react";
import { HStack, Icon } from "@chakra-ui/react";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

const Social = () => {
  return (
    <HStack spacing={6}>
      <Icon as={FaFacebookF} boxSize={8} />
      <Icon as={FaYoutube} boxSize={8} />
      <Icon as={FaInstagram} boxSize={8} />
      <Icon as={FaTwitter} boxSize={8} />
    </HStack>
  );
};

export default Social;