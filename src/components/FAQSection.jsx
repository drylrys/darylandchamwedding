import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  HStack,
  Text,
  VStack
} from "@chakra-ui/react";
import Section from "./Section";

const faqs = [
  {
    question: "What time should I arrive?",
    answer:
      "Kindly arrive by 2:00 PM so you are comfortably seated before the 3:00 PM ceremony."
  },
  {
    question: "Is parking available at the venue?",
    answer:
      "Yes, on-site parking is available. Please come early as parking slots may be limited during peak hours."
  },
  {
    question: "What is the dress code?",
    answer:
      "Formal / Suit & Tie. Please avoid overly bright colors and follow the sage, black, and white palette when possible."
  },
  {
    question: "Can I bring a plus-one?",
    answer:
      "Due to limited capacity, plus-ones are by invitation only and should be indicated on your RSVP."
  }
];

function FAQSection() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Helpful Information"
      description="Everything you may need before the big day."
      bg="evergreen"
    >
      <VStack spacing={{ base: 8, md: 10 }} maxW="3xl" mx="auto" w="full">
        {/* Ornament */}
        <HStack spacing={3} justify="center">
          <Box w="10" h="px" bg="offWhite" opacity={0.8} />
          <Text
            fontFamily="heading"
            fontSize="xs"
            color="gold.500"
            letterSpacing="0.25em"
          >
            ✦
          </Text>
          <Box w="10" h="px" bg="offWhite" opacity={0.8} />
        </HStack>

        <Accordion allowMultiple w="full">
          {faqs.map((item, index) => (
            <AccordionItem
              key={item.question}
              border="none"
              borderTop={index === 0 ? "1px solid" : "none"}
              borderBottom="1px solid"
              borderColor="sage.100"
            >
              <h3>
                <AccordionButton
                  py={{ base: 5, md: 6 }}
                  px={{ base: 3, md: 4 }}
                  bg="evergreen"
                  color="offWhite"
                  border="1px solid"
                  borderColor="sage.300"
                  borderRadius="sm"
                  _hover={{ bg: "evergreen", borderColor: "sage.300" }}
                >
                  <Box
                    as="span"
                    flex="1"
                    textAlign="left"
                    fontFamily="heading"
                    fontWeight="300"
                    color="offWhite"
                    fontSize={{ base: "lg", md: "xl" }}
                    letterSpacing="0.03em"
                  >
                    {item.question}
                  </Box>
                  <AccordionIcon color="offWhite" fontSize="lg" />
                </AccordionButton>
              </h3>
              <AccordionPanel px={0} pb={6}>
                <Text
                  color="offWhite"
                  lineHeight="tall"
                  fontSize={{ base: "sm", md: "md" }}
                >
                  {item.answer}
                </Text>
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </VStack>
    </Section>
  );
}

export default FAQSection;
