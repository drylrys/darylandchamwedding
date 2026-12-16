import {
  Box,
  Button,
  HStack,
  Image,
  SimpleGrid,
  Text,
  VStack
} from "@chakra-ui/react";
import NextLink from "next/link";
import Section from "./Section";

const storyPhotos = ["/images/optimized/6.webp", "/images/optimized/1.webp"];

function OurStorySection() {
  return (
    <Section
      id="story"
      eyebrow="Our Story"
      title="It All Started in a Classroom"
      verse={{ text: "Love is patient, love is kind.", reference: "1 Corinthians 13:4" }}
      bg="evergreen"
    >
      <VStack spacing={{ base: 8, md: 10 }} maxW="5xl" mx="auto" w="full">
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

        <Text color="sage.500" fontSize="sm" fontStyle="italic" textAlign="center">
          From quiet beginnings to a shared promise forever.
        </Text>

        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          spacing={{ base: 10, md: 16 }}
          alignItems="center"
        >
          {/* Text side */}
          <VStack spacing={6} align="flex-start">
            <Text
              color="sage.600"
              lineHeight="tall"
              fontSize={{ base: "md", md: "lg" }}
              fontFamily="heading"
              fontWeight="300"
            >
              We were once just classmates who shared conversations, laughter,
              and simple moments. Little did we know that those ordinary days
              would lead us to a love worth waiting for.
            </Text>

            <Text
              color="sage.600"
              lineHeight="tall"
              fontSize={{ base: "md", md: "lg" }}
              fontFamily="heading"
              fontWeight="300"
            >
              From college walks and street food to road trips and travels,
              every little moment brought us closer to forever.
            </Text>

            <Text
              color="sage.600"
              lineHeight="tall"
              fontSize={{ base: "md", md: "lg" }}
              fontFamily="heading"
              fontWeight="300"
            >
              And now, we’re ready to say “I do.”
            </Text>

            <Button
              as={NextLink}
              href="/story"
              className="our-story-read-more"
              variant="link"
              color="evergreen"
              fontSize="sm"
              fontWeight="semibold"
              _hover={{ color: "sage.200", textDecoration: "none" }}
            >
              Read Our Story <span aria-hidden="true">→</span>
            </Button>

            {/* Pull quote — gold left border, no bg fill */}
            <Box borderLeft="2px solid" borderColor="white" pl={4} py={1}>
              <Text
                fontFamily="heading"
                fontSize={{ base: "lg", md: "xl" }}
                color="sage.800"
                fontStyle="italic"
                fontWeight="300"
              >
                "A love story written with grace, faith, and forever in mind."
              </Text>
            </Box>
          </VStack>

          {/* Photo side — flat, no border-radius, no shadow, stacked offset layout */}
          <Box position="relative" minH={{ base: "380px", md: "480px" }}>
            {/* Primary photo — top-left, larger */}
            <Box
              position="absolute"
              top={0}
              left={0}
              w={{ base: "70%", md: "68%" }}
              overflow="hidden"
            >
              <Image
                src={storyPhotos[0]}
                alt="Romantic couple moment"
                w="full"
                h={{ base: "280px", md: "340px" }}
                objectFit="cover"
                display="block"
                transition="transform .5s ease"
                _hover={{ transform: "scale(1.03)" }}
              />
            </Box>

            {/* Secondary photo — bottom-right, smaller */}
            <Box
              position="absolute"
              right={0}
              bottom={0}
              w={{ base: "58%", md: "55%" }}
              overflow="hidden"
              borderTop="3px solid white"
              borderLeft="3px solid white"
            >
              <Image
                src={storyPhotos[1]}
                alt="Couple portrait"
                w="full"
                h={{ base: "200px", md: "240px" }}
                objectFit="cover"
                display="block"
                transition="transform .5s ease"
                _hover={{ transform: "scale(1.03)" }}
              />
            </Box>

            {/* Small gold accent line — bottom-left */}
            <Box
              position="absolute"
              bottom={{ base: "16px", md: "20px" }}
              left={0}
              w="32px"
              h="2px"
              bg="offWhite"
              opacity={0.5}
            />
          </Box>
        </SimpleGrid>
      </VStack>
    </Section>
  );
}

export default OurStorySection;
