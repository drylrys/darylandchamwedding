import { Box, HStack, Text, VStack } from "@chakra-ui/react";
import Section from "./Section";

function ContactSection() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Need Assistance?"
      verse={{ text: "Let all that you do be done in love.", reference: "1 Corinthians 16:14" }}
      bg="offWhite"
    >
      <VStack spacing={0} maxW="lg" mx="auto" w="full">
        {/* Ornament */}
        <HStack spacing={3} justify="center">
          <Box w="10" h="px" bg="evergreen" opacity={0.6} />
          <Text
            fontFamily="heading"
            fontSize="xs"
            color="gold.500"
            letterSpacing="0.25em"
          >
            ✦
          </Text>
          <Box w="10" h="px" bg="evergreen" opacity={0.6} />
        </HStack>

        <Box w="16" h="px" bg="sage.200" mx="auto" mt={6} mb={5} />
        <VStack spacing={4} maxW="md" textAlign="center">
          <Text color="sage.600" fontSize="sm" lineHeight="tall">
            Have a question as you prepare for our wedding? Feel free to reach
            out to us about your RSVP, the attire guide, directions, or any of
            the celebration details on this site. We’ll be glad to help.
          </Text>
          <Text color="sage.600" fontSize="sm" lineHeight="tall">
            We’re looking forward to sharing this special day with you. Thank
            you for being part of our celebration.
          </Text>
        </VStack>
      </VStack>
    </Section>
  );
}

export default ContactSection;
