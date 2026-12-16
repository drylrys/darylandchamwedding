import { Box, Container, HStack, Text, VStack } from "@chakra-ui/react";

function Footer() {
  return (
    <>
      <Box
        as="footer"
        py={16}
        bg="evergreen"
        className="wedding-section wedding-section--evergreen"
        borderTop="1px solid"
        borderColor="sage.100"
        position="relative"
        overflow="hidden"
        _before={{
          content: '""',
          position: "absolute",
          top: "-80px",
          left: "50%",
          transform: "translateX(-50%)",
          w: "300px",
          h: "300px",
          borderRadius: "full",
          bg: "rgba(164, 188, 159, 0.1)",
          filter: "blur(50px)",
          pointerEvents: "none"
        }}
      >
        <Container maxW="6xl" px={{ base: 5, md: 8 }}>
          <VStack spacing={5} position="relative">
            <HStack spacing={3} justify="center">
              <Box w="16" h="1px" bg="offWhite" opacity={0.8} />
              <Text color="gold.500" fontSize="lg" lineHeight="1">
                ✦
              </Text>
              <Box w="16" h="1px" bg="offWhite" opacity={0.8} />
            </HStack>

            <VStack spacing={1.5}>
              <HStack spacing={2} justify="center" align="center">
                <Text
                  fontFamily="heading"
                  fontSize={{ base: "3xl", md: "4xl" }}
                  color="sage.800"
                  letterSpacing="0.04em"
                >
                  Daryl
                </Text>
                <Text
                  color="gold.500"
                  fontSize={{ base: "2xl", md: "3xl" }}
                  lineHeight="1"
                  px={1}
                >
                  ♥
                </Text>
                <Text
                  fontFamily="heading"
                  fontSize={{ base: "3xl", md: "4xl" }}
                  color="sage.800"
                  letterSpacing="0.04em"
                >
                  Cham
                </Text>
              </HStack>
              <Text color="sage.700" fontSize="sm" letterSpacing="0.1em">
                March 7, 2027 · Oasis Manila
              </Text>
              <Text
                color="sage.500"
                fontSize="xs"
                letterSpacing="0.22em"
                fontWeight="semibold"
                pt={1}
              >
                #DARYLloveforCHAM
              </Text>
            </VStack>

            <Box w="20" h="1px" bg="sage.200" />
          </VStack>
        </Container>
      </Box>
      <Box bg="white" py={3} px={5}>
        <VStack spacing={1}>
          <Text
            color="sage.600"
            fontSize="xs"
            textAlign="center"
            letterSpacing="0.04em"
          >
            Personally crafted, thoughtfully developed, and lovingly tested by
            Daryl &amp; Cham. ♡
          </Text>
          <Text color="sage.500" fontSize="xs" textAlign="center">
            © {new Date().getFullYear()} | Made with love, for our forever.
          </Text>
        </VStack>
      </Box>
    </>
  );
}

export default Footer;
