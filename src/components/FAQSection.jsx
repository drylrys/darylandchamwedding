import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Button,
  HStack,
  Link,
  Text,
  VStack
} from "@chakra-ui/react";
import NextLink from "next/link";
import Section from "./Section";

const faqs = [
  {
    question: "When and where is the wedding?",
    answer:
      "Our special day is on March 7, 2027 at Oasis Manila. Please check your invitation for the complete details, including the ceremony and reception locations."
  },
  {
    question: "What time should I arrive?",
    answer:
      "We recommend arriving at least 30 minutes before the ceremony begins so you have enough time to settle in and find your seat. We can't wait to welcome you!"
  },
  {
    question: "What is the dress code?",
    answer:
      "Our requested dress code is Formal to Semi-Formal Attire. We would love to see our guests dressed in elegant shades of sage green and white, following the attire guide on our website."
  },
  {
    question: "Can I wear casual clothes?",
    answer:
      "We encourage everyone to follow the requested formal or semi-formal dress code. Please avoid overly casual outfits such as shorts, slippers, and everyday T-shirts."
  },
  {
    question: "Can I wear other colors aside from sage green and white?",
    answer:
      "We kindly encourage guests to stick to our wedding color palette. For gentlemen, coordinated black accents are also welcome, as shown in our attire guide."
  },
  {
    question: "Can I bring a plus-one?",
    answer:
      "We kindly ask that you follow the number of seats allocated to you in your invitation. If a plus-one is included, their name or guest allocation will be indicated in your invitation."
  },
  {
    question: "Can I bring my children?",
    answer:
      "Please refer to your invitation for the number of seats reserved for your party. We appreciate your understanding as we finalize our guest arrangements."
  },
  {
    question: "Do I need to confirm my attendance?",
    answer:
      "Yes, please! Kindly complete the RSVP form on our website before February 10, 2027 so we can properly prepare for your arrival."
  },
  {
    question: "What if I have already confirmed but cannot attend?",
    answer:
      "We completely understand that plans can change. Please inform us as soon as possible so we can update our guest list and arrangements."
  },
  {
    question: "Can I change my RSVP after submitting it?",
    answer:
      "If you need to update your response or guest information, please contact us directly so we can assist you."
  },
  {
    question: "Will food and drinks be served?",
    answer:
      "Yes! Food and refreshments will be served during the reception. We hope you enjoy the celebration and the meal prepared for everyone."
  },
  {
    question: "What if I have food allergies or dietary restrictions?",
    answer:
      "Please let us know about any food allergies or dietary requirements when submitting your RSVP, or contact us directly so we can discuss your needs."
  },
  {
    question: "Is parking available at the venue?",
    answer:
      "Please check the venue information provided with your invitation for parking availability and instructions. We recommend arriving early to allow time for parking."
  },
  {
    question: "How can I get to the wedding venue?",
    answer:
      "You can use the venue address provided in your invitation with Google Maps or your preferred navigation app. Please plan your journey ahead of time."
  },
  {
    question: "Will there be assigned seating?",
    answer:
      "Seating arrangements may be organized for your convenience. Please check the seating guide or ask our coordinators for assistance when you arrive."
  },
  {
    question: "Can I take photos and videos during the wedding?",
    answer:
      "We would love for you to capture beautiful memories! However, during the ceremony, we kindly ask that you keep the aisles clear and avoid blocking the professional photographers."
  },
  {
    question: "Can I post photos of the wedding on social media?",
    answer:
      "Absolutely! We would be happy to see the special moments you captured. Feel free to share your photos and tag us if you wish."
  },
  {
    question: "Should I bring a wedding gift?",
    answer:
      "Your presence is already a wonderful gift to us! However, if you wish to give something, we would be grateful for any thoughtful gesture."
  },
  {
    question: "Who should I contact if I have questions?",
    answer:
      "For any questions or concerns, please reach out to us through the contact details provided in your invitation or wedding website."
  },
  {
    question: "What if I arrive late?",
    answer:
      "We understand that unexpected delays can happen. If you arrive after the ceremony has started, please coordinate with our wedding staff so they can guide you without disrupting the ceremony."
  }
];

function FAQSection({ fullPage = false }) {
  const visibleFaqs = fullPage ? faqs : faqs.slice(0, 4);

  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Helpful Information"
      verse={{ text: "And over all these virtues put on love, which binds them all together in perfect unity.", reference: "Colossians 3:14" }}
      bg="evergreen"
    >
      <VStack spacing={{ base: 6, md: 8 }} maxW="3xl" mx="auto" w="full">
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

        <Text color="sage.500" fontSize="sm" textAlign="center">
          Everything you may need before the big day.
        </Text>

        <Accordion
          allowMultiple
          w="full"
          display="grid"
          gap={{ base: 3, md: 4 }}
        >
          {visibleFaqs.map((item, index) => (
            <AccordionItem
              key={item.question}
              border="1px solid"
              borderColor="whiteAlpha.300"
              borderRadius="md"
              overflow="hidden"
              bg="whiteAlpha.50"
              boxShadow="0 8px 24px rgba(18, 38, 26, 0.12)"
              transition="border-color .2s ease, background .2s ease"
              _hover={{ borderColor: "gold.300", bg: "whiteAlpha.100" }}
            >
              <h3>
                <AccordionButton
                  py={{ base: 4, md: 5 }}
                  px={{ base: 4, md: 6 }}
                  bg="transparent"
                  color="offWhite"
                  _hover={{ bg: "transparent" }}
                  _expanded={{ bg: "whiteAlpha.100" }}
                  _focusVisible={{
                    boxShadow: "inset 0 0 0 2px",
                    color: "gold.200"
                  }}
                >
                  <Box
                    as="span"
                    display="grid"
                    placeItems="center"
                    flexShrink={0}
                    w={{ base: 8, md: 9 }}
                    h={{ base: 8, md: 9 }}
                    mr={{ base: 3, md: 4 }}
                    border="1px solid"
                    borderColor="gold.400"
                    borderRadius="full"
                    color="gold.200"
                    fontSize="xs"
                    fontFamily="heading"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Box>
                  <Box
                    as="span"
                    flex="1"
                    textAlign="left"
                    fontFamily="heading"
                    fontWeight="400"
                    color="offWhite"
                    fontSize={{ base: "md", md: "lg" }}
                    letterSpacing="0.02em"
                    lineHeight="short"
                  >
                    {item.question}
                  </Box>
                  <AccordionIcon color="gold.300" fontSize="xl" ml={3} />
                </AccordionButton>
              </h3>
              <AccordionPanel
                px={{ base: 4, md: 6 }}
                pt={0}
                pb={{ base: 5, md: 6 }}
                pl={{ base: 15, md: 19 }}
                borderTop="1px solid"
                borderColor="whiteAlpha.200"
              >
                <Text
                  color="sage.100"
                  lineHeight="1.9"
                  fontSize={{ base: "sm", md: "md" }}
                  maxW="3xl"
                >
                  {item.answer}
                </Text>
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
        {!fullPage && (
          <Button
            as={NextLink}
            href="/faq"
            variant="outline"
            color="offWhite"
            borderColor="gold.300"
            borderRadius="full"
            px={7}
            py={6}
            letterSpacing="0.04em"
            _hover={{
              bg: "gold.300",
              color: "evergreen",
              borderColor: "gold.300"
            }}
          >
            Show more FAQs
          </Button>
        )}
        {fullPage && (
          <VStack
            spacing={4}
            textAlign="center"
            maxW="xl"
            mt={4}
            pt={8}
            borderTop="1px solid"
            borderColor="whiteAlpha.300"
          >
            <Text color="gold.300" fontFamily="heading" fontSize="2xl">
              A Little Note From Us
            </Text>
            <Text color="offWhite" lineHeight="tall">
              We are so excited to celebrate this special milestone with you!
              Thank you for taking the time to read through these details and
              for being part of our love story.
            </Text>
            <Text color="offWhite" fontFamily="heading" fontSize="lg">
              With love, Daryl &amp; Cham ♡
            </Text>
          </VStack>
        )}
        {fullPage && (
          <Link
            as={NextLink}
            href="/invitation#faq"
            alignSelf="flex-start"
            display={{ base: "inline-flex", md: "none" }}
            className="mobile-back-button"
            color="offWhite"
            fontWeight="medium"
            fontSize="sm"
            lineHeight="short"
            py={2}
            aria-label="Back to invitation"
            _hover={{ textDecoration: "underline" }}
          >
            ← Back
          </Link>
        )}
      </VStack>
    </Section>
  );
}

export default FAQSection;
