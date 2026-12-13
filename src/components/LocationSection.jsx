import { ExternalLinkIcon } from "@chakra-ui/icons";
import {
  AspectRatio,
  Box,
  HStack,
  Image,
  Link,
  SimpleGrid,
  Text,
  VStack
} from "@chakra-ui/react";
import Section from "./Section";

const venuePhoto = "images/oasis.jpeg";

function LocationSection() {
  return (
    <Section
      id="location"
      eyebrow="Location"
      title="Oasis Manila"
      verse={{ text: "This is the day the Lord has made; let us rejoice and be glad in it.", reference: "Psalm 118:24" }}
      bg="evergreen"
    >
      <VStack spacing={{ base: 8, md: 10 }} maxW="5xl" mx="auto" w="full">
        {/* ── Ornament + tagline ── */}
        <VStack spacing={2} textAlign="center">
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
          <Text color="sage.500" fontSize="sm" fontStyle="italic">
            A serene garden setting, thoughtfully chosen for our day.
          </Text>
        </VStack>

        <Link
          href="https://maps.google.com/?q=Oasis+Manila+Philippines"
          target="_blank"
          rel="noopener noreferrer"
          color="sage.500"
          fontSize="sm"
          letterSpacing="0.08em"
          textTransform="uppercase"
          _hover={{ color: "gold.500", textDecoration: "none" }}
          transition="color .2s"
          display="inline-flex"
          alignItems="center"
          gap={1.5}
        >
          Open in Google Maps <ExternalLinkIcon boxSize={3} />
        </Link>

        {/* ── Venue photo and map ── */}
        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          spacing={{ base: 6, md: 8 }}
          alignItems="stretch"
          w="full"
        >
          <Box position="relative" overflow="hidden">
            <Image
              src={venuePhoto}
              alt="Garden wedding venue inspiration"
              w="full"
              h={{ base: "260px", md: "320px" }}
              objectFit="cover"
              transition="transform .5s ease"
              _hover={{ transform: "scale(1.03)" }}
            />
            <Box
              position="absolute"
              left={0}
              bottom={0}
              w="full"
              px={5}
              py={3}
              bg="rgba(52,76,61,0.55)"
            >
              <Text
                fontFamily="heading"
                fontSize="lg"
                color="white"
                fontWeight="300"
                letterSpacing="0.06em"
              >
                A garden celebration
              </Text>
              <Text
                color="whiteAlpha.800"
                fontSize="xs"
                letterSpacing="0.12em"
                textTransform="uppercase"
              >
                Manila, Philippines
              </Text>
            </Box>
          </Box>

          <AspectRatio ratio={4 / 3}>
            <Box
              as="iframe"
              title="Oasis Manila"
              src="https://maps.google.com/maps?q=Oasis%20Manila%20Philippines&t=&z=14&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              border="0"
            />
          </AspectRatio>
        </SimpleGrid>
      </VStack>
    </Section>
  );
}

export default LocationSection;
