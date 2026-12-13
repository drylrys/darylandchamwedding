import { Box, HStack, Text, VStack } from "@chakra-ui/react";
import Section from "./Section";

const timeline = [
  {
    time: "3:00 PM",
    event: "Entourage Assembly",
    label: "Getting ready for the ceremony"
  },
  { time: "3:30 PM", event: "Guest Arrival", label: "Welcome to our wedding" },
  { time: "4:00 PM", event: "Wedding Ceremony", label: "The exchange of vows" },
  { time: "5:00 PM", event: "Recessional", label: "Post-ceremony portraits" },
  {
    time: "5:30 PM",
    event: "Food & Mingle",
    label: "Enjoy food carts & refreshments"
  },
  {
    time: "6:00 PM",
    event: "Wedding Reception",
    label: "Dinner, toasts & celebration"
  }
];

function EventDetailsSection() {
  return (
    <Section
      id="details"
      eyebrow="Event Details"
      title="Wedding Day Timeline"
      verse={{
        text: "He has made everything beautiful in its time.",
        reference: "Ecclesiastes 3:11"
      }}
      bg="offWhite"
    >
      <VStack spacing={{ base: 7, md: 9 }} maxW="3xl" mx="auto" w="full">
        {/* Ornament */}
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

        <Text color="sage.500" fontSize="sm" textAlign="center">
          Please arrive early so we can begin the ceremony on time.
        </Text>

        {/* Timeline rows */}
        <VStack align="stretch" spacing={0} w="full">
          {timeline.map((item, index) => (
            <HStack
              key={item.event}
              w="full"
              justify="space-between"
              align={{ base: "flex-start", md: "center" }}
              py={{ base: 4, md: 6 }}
              borderBottom={
                index === timeline.length - 1 ? "none" : "1px solid"
              }
              borderColor="sage.100"
            >
              {/* Time */}
              <Text
                fontFamily="heading"
                fontSize={{ base: "xl", md: "2xl" }}
                color="sage.300"
                fontWeight="300"
                letterSpacing="0.04em"
                minW={{ base: "80px", md: "110px" }}
              >
                {item.time}
              </Text>

              {/* Dot */}
              <Box
                w="6px"
                h="6px"
                borderRadius="full"
                bg="sage.500"
                opacity={0.5}
                flexShrink={0}
                mt={{ base: 2, md: 0 }}
              />

              {/* Event + label */}
              <VStack
                align="flex-end"
                spacing={0.5}
                flex={1}
                minW={0}
                pl={{ base: 2, md: 4 }}
              >
                <Text
                  fontFamily="heading"
                  fontSize={{ base: "lg", md: "xl" }}
                  color="sage.800"
                  fontWeight="300"
                  letterSpacing="0.04em"
                  textAlign="right"
                  w="full"
                >
                  {item.event}
                </Text>
                <Text
                  fontSize={{ base: "2xs", md: "xs" }}
                  color="sage.400"
                  letterSpacing={{ base: "0.06em", md: "0.14em" }}
                  textTransform="uppercase"
                  textAlign="right"
                  w="full"
                  lineHeight="short"
                >
                  {item.label}
                </Text>
              </VStack>
            </HStack>
          ))}
        </VStack>
      </VStack>
    </Section>
  );
}

export default EventDetailsSection;
