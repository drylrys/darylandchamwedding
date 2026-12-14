"use client";

import {
  Box,
  Image,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  Text,
  VStack
} from "@chakra-ui/react";
import { useState } from "react";
import NextLink from "next/link";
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
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <>
      <Section
        id="gallery"
        eyebrow="Gallery"
        title="Moments of Us"
        verse={{
          text: "The Lord has done great things for us, and we are filled with joy.",
          reference: "Psalm 126:3"
        }}
      >
        <VStack spacing={4} maxW="5xl" mx="auto" w="full">
          {/* Ornament */}
          <Box
            display="flex"
            alignItems="center"
            gap={3}
            justifyContent="center"
          >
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

          <Text color="sage.500" fontSize="sm" textAlign="center">
            A few memories before we say “I do”.
          </Text>

          <Box className="gallery-grid" w="full">
            {photos.map(({ src, layout }, index) => (
              <Box
                as="button"
                type="button"
                key={src}
                className={`gallery-card gallery-card--${layout}`}
                aria-label={`View memory ${index + 1}`}
                onClick={() => setActivePhoto({ src, index })}
              >
                <Image
                  className="gallery-img"
                  src={`/${src}`}
                  alt={`Daryl and Cham memory ${index + 1}`}
                  w="full"
                  h="full"
                  objectFit="cover"
                  display="block"
                  loading={index < 4 ? "eager" : "lazy"}
                />
                <Box className="gallery-overlay">
                  <Text className="gallery-caption" aria-hidden="true">
                    Memory <span>{String(index + 1).padStart(2, "0")}</span>
                  </Text>
                </Box>
              </Box>
            ))}
          </Box>
          <Link
            as={NextLink}
            href="/invitation#gallery"
            alignSelf="flex-start"
            display={{ base: "inline-flex", md: "none" }}
            className="mobile-back-button"
            color="evergreen"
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
      <Modal
        isOpen={Boolean(activePhoto)}
        onClose={() => setActivePhoto(null)}
        isCentered
        size="6xl"
        motionPreset="fade"
      >
        <ModalOverlay bg="blackAlpha.800" backdropFilter="blur(4px)" />
        <ModalContent bg="transparent" boxShadow="none" mx={4}>
          <ModalCloseButton
            zIndex={1}
            color="white"
            bg="blackAlpha.600"
            _hover={{ bg: "blackAlpha.800" }}
            aria-label="Close photo"
          />
          <ModalBody p={0} display="grid" placeItems="center">
            {activePhoto && (
              <Image
                src={`/${activePhoto.src}`}
                alt={`Daryl and Cham memory ${activePhoto.index + 1}`}
                maxW="full"
                maxH="85vh"
                objectFit="contain"
                borderRadius="sm"
              />
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}

export default GallerySection;
