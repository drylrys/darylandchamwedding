import { Box, HStack, Image, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import Section from "./Section";

const sampleLooks = [
  {
    title: "Ladies Formal & Semi-Formal",
    caption:
      "Choose a long formal dress or a shorter semi-formal style in the wedding palette.",
    image: "/images/optimized/women-guest.webp"
  },
  {
    title: "Gentlemen Formal & Semi-Formal",
    caption:
      "Wear a suit coat for formal attire or a polished shirt without a coat for semi-formal, in the wedding palette.",
    image: "/images/optimized/men-guest.webp"
  }
];

const attireGuide = [
  {
    title: "Overall",
    detail:
      "Choose formal or semi-formal attire in Off White, Light Sage, Sage, Evergreen, or Black."
  },
  {
    title: "Ladies",
    detail:
      "Formal: long dresses. Semi-formal: shorter dresses. Choose any color from the wedding palette."
  },
  {
    title: "Gentlemen",
    detail:
      "Formal: wear a suit coat. Semi-formal: a polished shirt without a coat. Choose any color from the wedding palette."
  }
];

// Colour swatches — no badge cards, just flat circles + label
const palette = [
  { label: "Off White", bg: "#FAF9F6", border: "#DBE4D9" },
  { label: "Light Sage", bg: "#DBE4D9" },
  { label: "Sage", bg: "#8EA58C" },
  { label: "Evergreen", bg: "#344C3D" },
  { label: "Black", bg: "#1A1A1A" }
];

function DressCodeSection() {
  return (
    <Section
      id="dresscode"
      eyebrow="Dress Code"
      title="Formal & Semi-Formal"
      verse={{ text: "People look at the outward appearance, but the Lord looks at the heart.", reference: "1 Samuel 16:7" }}
      bg="offWhite"
    >
      <VStack spacing={{ base: 8, md: 10 }} maxW="4xl" mx="auto" w="full">
        {/* ── Colour palette ── */}
        <VStack spacing={3}>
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
            {palette.map(({ label, bg, border }) => (
              <VStack key={label} spacing={2}>
                <Box
                  w="48px"
                  h="48px"
                  borderRadius="full"
                  bg={bg}
                  border={border ? `1px solid ${border}` : undefined}
                />
                <Text
                  fontSize="sm"
                  color="sage.500"
                  letterSpacing="0.06em"
                >
                  {label}
                </Text>
              </VStack>
            ))}
          </HStack>
        </VStack>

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
            <Text color="sage.600" fontSize="sm" maxW="sm" mt={1}>
              Choose the level of formality that suits you, in a palette that
              complements our romantic garden wedding.
            </Text>
          </VStack>

          <SimpleGrid
            columns={{ base: 1, md: 3 }}
            spacing={{ base: 0, md: 8 }}
            w="full"
          >
            {attireGuide.map((item, index) => (
              <VStack
                key={item.title}
                spacing={2}
                textAlign="center"
                borderBottom={{ base: "1px solid", md: "none" }}
                borderRight={{
                  base: "none",
                  md: index < attireGuide.length - 1 ? "1px solid" : "none"
                }}
                borderColor="sage.100"
                pb={{ base: 6, md: 0 }}
                mb={{ base: 6, md: 0 }}
                px={{ base: 0, md: 6 }}
              >
                <Text
                  fontFamily="heading"
                  fontSize={{ base: "lg", md: "xl" }}
                  color="sage.800"
                  fontWeight="300"
                  letterSpacing="0.06em"
                >
                  {item.title}
                </Text>
                <Box w="8" h="px" bg="sage.200" mx="auto" />
                <Text color="sage.600" fontSize="sm" lineHeight="tall">
                  {item.detail}
                </Text>
              </VStack>
            ))}
          </SimpleGrid>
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
              <VStack key={look.title} spacing={3} align="stretch">
                <Image
                  src={look.image}
                  alt={look.title}
                  h={{ base: "240px", md: "280px" }}
                  w="full"
                  objectFit="cover"
                  transition="transform .35s ease"
                  _hover={{ transform: "scale(1.02)" }}
                />
                <VStack spacing={1} px={1}>
                  <Text
                    fontFamily="heading"
                    fontSize="md"
                    color="sage.800"
                    fontWeight="300"
                    letterSpacing="0.04em"
                  >
                    {look.title}
                  </Text>
                  <Text color="sage.500" fontSize="xs" textAlign="center">
                    {look.caption}
                  </Text>
                </VStack>
              </VStack>
            ))}
          </SimpleGrid>
        </VStack>
      </VStack>
    </Section>
  );
}

export default DressCodeSection;
