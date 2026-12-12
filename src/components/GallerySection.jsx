import { Box, Image, Text, VStack } from "@chakra-ui/react";
import Section from "./Section";

const photos = [
  { src: "images/optimized/2.webp", layout: "feature" },
  { src: "images/optimized/3.webp", layout: "portrait" },
  { src: "images/optimized/15.webp", layout: "standard" },
  { src: "images/optimized/7.webp", layout: "standard" },
  { src: "images/optimized/10.webp", layout: "wide" },
  { src: "images/optimized/11.webp", layout: "standard" },
  { src: "images/optimized/1.webp", layout: "standard" },
  { src: "images/optimized/4.webp", layout: "portrait" },
  { src: "images/optimized/new1.webp", layout: "standard" },
  { src: "images/optimized/new2.webp", layout: "wide" },
  { src: "images/optimized/new3.webp", layout: "portrait" },
  { src: "images/optimized/new4.webp", layout: "feature" },
  { src: "images/optimized/new5.webp", layout: "standard" },
  { src: "images/optimized/new12.webp", layout: "wide" },
  { src: "images/optimized/new7.webp", layout: "standard" },
  { src: "images/optimized/new9.webp", layout: "portrait" },
  { src: "images/optimized/new6.webp", layout: "feature" },
  { src: "images/optimized/6.webp", layout: "wide" },
  { src: "images/optimized/8.webp", layout: "standard" },
  { src: "images/optimized/16.webp", layout: "feature" },
  { src: "images/optimized/12-photo.webp", layout: "standard" },
  { src: "images/optimized/12-background.webp", layout: "wide" },
  { src: "images/optimized/13.webp", layout: "portrait" },
  { src: "images/optimized/14.webp", layout: "standard" },
  { src: "images/optimized/17.webp", layout: "feature" },
  { src: "images/optimized/new11.webp", layout: "portrait" }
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
