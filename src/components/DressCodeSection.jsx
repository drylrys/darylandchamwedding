import { Box, HStack, Image, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import Section from "./Section";

const sampleLooks = [
  {
    image: "/images/optimized/guests-outfit-women.webp",
    title: "Women's wedding outfit inspiration"
  },
  {
    image: "/images/optimized/guests-outfit-men.webp",
    title: "Men's wedding outfit inspiration"
  }
];

// Colour swatches — no badge cards, just flat circles + label
const palette = [
  { bg: "#DBE4D9" },
  { bg: "#8EA58C" },
  { bg: "#4A6741" },
  { bg: "#344C3D" }
];

function DressCodeSection() {
  return (
    <Section
      id="dresscode"
      eyebrow="Dress Code"
      title="Formal & Semi-Formal"
      verse={{
        text: "People look at the outward appearance, but the Lord looks at the heart.",
        reference: "1 Samuel 16:7"
      }}
      bg="offWhite"
    >
      <VStack spacing={{ base: 8, md: 10 }} maxW="4xl" mx="auto" w="full">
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

        {/* ── Attire guide ── */}
        <VStack spacing={8} w="full">
          <VStack spacing={2} textAlign="center">
            <Text
              fontFamily="heading"
              fontSize={{ base: "xl", md: "2xl" }}
              color="sage.800"
              fontWeight="300"
              letterSpacing="0.06em"
            >
              Attire Guide
            </Text>
            <Box w="16" h="px" bg="sage.300" />
            <Text color="sage.600" fontSize="sm" maxW="md" mt={1}>
              Choose the level of formality that suits you, whether formal or
              semi-formal, in a style that complements our dreamy garden theme.
            </Text>
            <Text color="sage.600" fontSize="sm" maxW="lg" mt={1}>
              We kindly encourage you to wear attire in our wedding palette:
              Off-White, Light Sage, Sage Green, Evergreen, or Black.
            </Text>
          </VStack>
        </VStack>

        {/* ── Colour palette ── */}
        <VStack spacing={3}>
          <Text
            fontFamily="heading"
            fontSize={{ base: "xl", md: "2xl" }}
            color="sage.800"
            fontWeight="300"
            letterSpacing="0.06em"
          >
            Color Palette
          </Text>
          <Box w="16" h="px" bg="sage.300" />
          <HStack spacing={8} justify="center" flexWrap="wrap">
            {palette.map(({ bg, border }, index) => (
              <VStack key={index} spacing={2}>
                <Box
                  w="48px"
                  h="48px"
                  borderRadius="full"
                  bg={bg}
                  border={border ? `1px solid ${border}` : undefined}
                />
              </VStack>
            ))}
          </HStack>
        </VStack>

        {/* ── Sample looks ── */}
        <VStack spacing={6} w="full">
          <VStack spacing={1} textAlign="center">
            <Text
              fontSize="xs"
              color="sage.400"
              letterSpacing="0.2em"
              textTransform="uppercase"
            >
              Sample Looks
            </Text>
            <Box w="10" h="px" bg="sage.200" mx="auto" />
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5} w="full">
            {sampleLooks.map((look) => (
              <VStack key={look.image} spacing={3} align="stretch">
                <Image
                  src={look.image}
                  alt={look.title}
                  h={{ base: "240px", md: "280px" }}
                  w="full"
                  objectFit="cover"
                  transition="transform .35s ease"
                  _hover={{ transform: "scale(1.02)" }}
                />
              </VStack>
            ))}
          </SimpleGrid>
        </VStack>
      </VStack>
    </Section>
  );
}

export default DressCodeSection;
