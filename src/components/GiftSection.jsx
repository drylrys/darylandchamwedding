import { Box, HStack, Image, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import Section from "./Section";

const giftPhoto = "images/optimized/8.webp";

function GiftSection() {
  return (
    <Section
      id="gift"
      eyebrow="Gift Note"
      title="A Note of Gratitude"
      verse={{
        text: "Every good gift and every perfect gift is from above.",
        reference: "James 1:17"
      }}
      bg="evergreen"
    >
      <VStack spacing={{ base: 4, md: 6 }} maxW="5xl" mx="auto" w="full">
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

        <Text color="sage.500" fontSize="sm" textAlign="center" maxW="2xl">
          Your presence and prayers are the greatest gift we could ask for.
        </Text>

        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          spacing={{ base: 10, md: 14 }}
          alignItems="center"
          w="full"
        >
          {/* Image — no border-radius, no shadow */}
          <Box overflow="hidden">
            <Image
              src={giftPhoto}
              alt="Gift note visual"
              w="full"
              h={{ base: "260px", md: "380px" }}
              objectFit="cover"
              transition="transform .5s ease"
              _hover={{ transform: "scale(1.03)" }}
              display="block"
            />
          </Box>

          {/* Text content */}
          <VStack align="flex-start" spacing={6}>
            <Text
              color="sage.700"
              lineHeight="tall"
              fontSize={{ base: "md", md: "lg" }}
              fontFamily="heading"
              fontWeight="300"
            >
              Your love and prayers have supported us through every season, and
              we are grateful to begin this new chapter surrounded by your
              presence.
            </Text>
            <Text
              color="sage.700"
              lineHeight="tall"
              fontSize={{ base: "md", md: "lg" }}
              fontFamily="heading"
              fontWeight="300"
            >
              If you wish to bless us further, a monetary gift toward our future
              together would be gratefully appreciated.
            </Text>
          </VStack>
        </SimpleGrid>
      </VStack>
    </Section>
  );
}

export default GiftSection;
