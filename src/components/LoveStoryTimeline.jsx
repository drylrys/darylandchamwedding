"use client";

import { Box, HStack, Image, Link, Text, VStack } from "@chakra-ui/react";
import NextLink from "next/link";
import Section from "./Section";

const milestones = [
  {
    title: "Where It All Began",
    subtitle: "College days",
    story:
      "We became classmates when students from one section were moved into the other. Neither of us knew that sharing a classroom would be the start of our story.",
    image: "/images/optimized/ospic/ospic-02.webp"
  },
  {
    title: "From Classmates to Friends",
    subtitle: "The little things",
    story:
      "Simple conversations and laughter helped our friendship grow. As we shared more of our lives, our feelings for each other slowly became more than friendship.",
    image: "/images/optimized/ospic/ospic-01.webp"
  },
  {
    title: "The Confession",
    subtitle: "A brave new beginning",
    story:
      "He found the courage to share his feelings and ask to begin courting; she said yes. Together, we began a new chapter.",
    image: "/images/optimized/ospic/ospic-03.webp"
  },
  {
    title: "Simple Walks and Shared Moments",
    subtitle: "Walking, eating, and chatting",
    story:
      "As students, we kept our dates simple: walking together, sharing something to eat, and chatting along the way. Those ordinary moments became some of our most treasured memories.",
    image: "/images/optimized/ospic/ospic-04.webp"
  },
  {
    title: "A Love Worth Waiting For",
    subtitle: "Patience, growth, and a new chapter",
    story:
      "We chose patience while finishing college, beginning our careers, and growing together. Along the way, we learned to love with understanding, respect, and faith. We knew what we were building was worth the wait.",
    image: "/images/optimized/ospic/ospic-05.webp"
  },
  {
    title: "Finally, Official!",
    subtitle: "A new chapter together",
    story:
      "After a season of friendship, patience, and getting to know each other, we officially became a couple. Our story was just beginning.",
    image: "/images/optimized/ospic/ospic-06.webp"
  },
  {
    title: "Our First Flight Together",
    subtitle: "Boracay",
    story:
      "Boracay was our first trip by plane together, a special milestone and the beginning of many places we hoped to discover side by side.",
    image: "/images/optimized/ospic/ospic-07.webp"
  },
  {
    title: "More Adventures, More Memories",
    subtitle: "Palawan and beyond",
    story:
      "Exploring Palawan gave us new stories to treasure and reminded us that the best part of every journey is being together. There are many more adventures ahead.",
    image: "/images/optimized/ospic/ospic-08.webp"
  },
  {
    title: "Taking Our Love to Another Level",
    subtitle: "The proposal",
    story:
      "After friendship, courtship, and countless adventures, we reached a moment we’ll always treasure: one of us asked, and the other said yes. We chose each other again, this time for a lifetime.",
    image: "/images/optimized/ospic/ospic-09.webp"
  },
  {
    title: "Forever Starts Here",
    subtitle: "March 7, 2027",
    story:
      "Now we look forward to becoming husband and wife, building a home centered on God’s love, and sharing a lifetime of growth, new places, and cherished memories. Our next chapter begins here.",
    image: "/images/optimized/ospic/ospic-10.webp"
  }
];

function LoveStoryTimeline() {
  return (
    <Section
      id="full-love-story"
      eyebrow="Our Journey"
      title="From Classmates to Forever"
      description="A few moments that brought us here, and the beginning of all that’s still to come."
      verse={{
        text: "We have prayed, laughed, and grown side by side.",
        reference: "Our Love Story"
      }}
      bg="offWhite"
    >
      <VStack spacing={{ base: 8, md: 12 }} maxW="5xl" mx="auto" w="full">
        {milestones.map((milestone, index) => (
          <Box key={milestone.title} w="full">
            <HStack
              align="stretch"
              spacing={{ base: 0, md: 8 }}
              flexDir={{
                base: "column",
                md: index % 2 ? "row-reverse" : "row"
              }}
              bg="white"
              border="1px solid"
              borderColor="sage.100"
              overflow="hidden"
            >
              {milestone.image && (
                <Image
                  src={milestone.image}
                  alt={`${milestone.subtitle} — Daryl and Cham`}
                  w={{ base: "full", md: "50%" }}
                  h={{ base: "240px", md: "320px" }}
                  objectFit="cover"
                  display="block"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              )}
              <VStack
                align="flex-start"
                justify="center"
                spacing={3}
                p={{ base: 5, md: 8 }}
                flex="1"
              >
                <Text
                  color="gold.600"
                  fontSize="xs"
                  letterSpacing="0.2em"
                  textTransform="uppercase"
                >
                  {String(index + 1).padStart(2, "0")} · {milestone.subtitle}
                </Text>
                <Text
                  as="h2"
                  color="sage.800"
                  fontFamily="heading"
                  fontSize={{ base: "xl", md: "2xl" }}
                  fontWeight="300"
                >
                  {milestone.title}
                </Text>
                <Box w="12" h="px" bg="sage.300" />
                <Text color="sage.600" fontSize="sm" lineHeight="tall">
                  {milestone.story}
                </Text>
              </VStack>
            </HStack>
          </Box>
        ))}

        <Link
          as={NextLink}
          href="/invitation#story"
          alignSelf="flex-start"
          display={{ base: "inline-flex", md: "none" }}
          className="mobile-back-button"
          color="sage.700"
          fontWeight="medium"
          fontSize="sm"
          lineHeight="short"
          py={2}
          aria-label="Back to invitation"
          _hover={{ textDecoration: "underline" }}
        >
          ← Back
        </Link>
      </VStack>
    </Section>
  );
}

export default LoveStoryTimeline;
