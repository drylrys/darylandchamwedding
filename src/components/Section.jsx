"use client";

import { Box, Container, Heading, Text, VStack } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";

function Section({
  id,
  eyebrow,
  title,
  description,
  descriptionFontSize,
  verse,
  contentSpacing = { base: 6, md: 8 },
  children,
  bg = "offWhite"
}) {
  const isEvergreen = bg === "evergreen";
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <Box
      id={id}
      as="section"
      py={{ base: 16, md: 24 }}
      bg={bg}
      className={`wedding-section ${isEvergreen ? "wedding-section--evergreen" : "wedding-section--off-white"}`}
      ref={sectionRef}
    >
      <Container maxW="6xl" px={{ base: 5, md: 8 }}>
        <VStack
          spacing={contentSpacing}
          align="stretch"
          opacity={isVisible ? 1 : 0}
          transform={isVisible ? "translateY(0px)" : "translateY(14px)"}
          transition="opacity .65s ease, transform .65s ease"
        >
          {(eyebrow || title || description) && (
            <VStack
              align="center"
              spacing={2}
              maxW="3xl"
              w="full"
              mx="auto"
            >
              {eyebrow && (
                <Text
                  textTransform="uppercase"
                  letterSpacing="0.18em"
                  fontSize="xs"
                  color="sage.700"
                  fontWeight="semibold"
                >
                  {eyebrow}
                </Text>
              )}
              {title && (
                <Heading
                  size={{ base: "xl", md: "2xl" }}
                  textAlign="center"
                  color="black"
                >
                  {title}
                </Heading>
              )}
              {verse && (
                <VStack spacing={1} maxW="2xl" pt={1}>
                  <Text
                    color="sage.600"
                    fontFamily="heading"
                    fontSize={{ base: "sm", md: "md" }}
                    fontStyle="italic"
                    fontWeight="300"
                    textAlign="center"
                  >
                    “{verse.text}”
                  </Text>
                  <Text
                    color="sage.500"
                    fontSize="xs"
                    letterSpacing="0.12em"
                    textTransform="uppercase"
                    textAlign="center"
                  >
                    {verse.reference}
                  </Text>
                </VStack>
              )}
              {description && (
                <Text
                  color="sage.800"
                  fontSize={descriptionFontSize}
                  textAlign="center"
                >
                  {description}
                </Text>
              )}
            </VStack>
          )}
          {children}
        </VStack>
      </Container>
    </Box>
  );
}

export default Section;
