import { Box, Image, Text, VStack } from "@chakra-ui/react";
import Section from "./Section";

const photos = [
  { src: "images/2.JPG", layout: "feature" },
  { src: "images/3.JPG", layout: "portrait" },
  { src: "images/15.JPG", layout: "standard" },
  { src: "images/7.JPG", layout: "standard" },
  { src: "images/10.JPG", layout: "wide" },
  { src: "images/11.JPG", layout: "standard" },
  { src: "images/1.jpg", layout: "standard" },
  { src: "images/4.JPG", layout: "portrait" },
  { src: "images/5.JPG", layout: "standard" },
  { src: "images/6.JPG", layout: "wide" },
  { src: "images/8.jpg", layout: "standard" },
  { src: "images/16.JPG", layout: "feature" },
  { src: "images/12.JPG", layout: "standard" },
  { src: "images/12.png", layout: "wide" },
  { src: "images/13.JPG", layout: "portrait" },
  { src: "images/14.JPG", layout: "standard" }
];

function GallerySection() {
  return (
    <Section
      id="gallery"
      eyebrow="Gallery"
      title="Moments of Us"
      description="A few memories before we say 'I do'."
    >
      <VStack spacing={6} maxW="5xl" mx="auto" w="full">
        {/* Ornament */}
        <Box display="flex" alignItems="center" gap={3} justifyContent="center">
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
        </Box>

        <Box className="gallery-grid" w="full">
          {photos.map(({ src, layout }, index) => (
            <Box key={src} className={`gallery-card gallery-card--${layout}`}>
              <Image
                className="gallery-img"
                src={`/${src}`}
                alt={`Daryl and Cham memory ${index + 1}`}
                w="full"
                h="full"
                objectFit="cover"
                display="block"
                loading="lazy"
              />
              <Box className="gallery-overlay">
                <Text className="gallery-caption" aria-hidden="true">
                  Memory <span>{String(index + 1).padStart(2, "0")}</span>
                </Text>
              </Box>
            </Box>
          ))}
        </Box>
      </VStack>
    </Section>
  );
}

export default GallerySection;
