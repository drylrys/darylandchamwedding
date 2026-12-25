import { Box, HStack, Image, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import Section from "./Section";

const outfitGroups = [
  {
    label: "Entourage",
    looks: [
      {
        image: "/images/optimized/outfit-entourage.webp",
        title: "Entourage outfit guide",
        width: 594,
        height: 925
      }
    ]
  },
  {
    label: "Guests",
    looks: [
      {
        image: "/images/optimized/guests-outfit-men.webp",
        title: "Men's guest outfit guide",
        width: 1600,
        height: 1131
      },
      {
        image: "/images/optimized/guests-outfit-women.webp",
        title: "Women's guest outfit guide",
        width: 1600,
        height: 1131
      }
    ]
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
              Light Sage, Sage Green, Forest Green or Evergreen.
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
              Outfit Inspiration
            </Text>
            <Box w="10" h="px" bg="sage.200" mx="auto" />
          </VStack>

          <VStack spacing={8} w="full">
            {outfitGroups.map((group) => (
              <VStack key={group.label} spacing={4} w="full">
                <Text
                  fontFamily="heading"
                  fontSize={{ base: "xl", md: "2xl" }}
                  color="sage.800"
                  fontWeight="300"
                  letterSpacing="0.06em"
                  textAlign="center"
                >
                  {group.label}
                </Text>
                <SimpleGrid
                  columns={{ base: 1, md: group.looks.length }}
                  spacing={5}
                  w="full"
                >
                  {group.looks.map((look) => (
                    <Box
                      key={look.image}
                      h="320px"
                      w="full"
                      p={{ base: 3, md: 5 }}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      bg="white"
                    >
                      <Image
                        src={look.image}
                        alt={look.title}
                        width={look.width}
                        height={look.height}
                        h="full"
                        w="full"
                        objectFit="contain"
                        transition="transform .35s ease"
                        _hover={{ transform: "scale(1.02)" }}
                      />
                    </Box>
                  ))}
                </SimpleGrid>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </Section>
  );
}

export default DressCodeSection;
