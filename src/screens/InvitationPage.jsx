"use client";

import { useEffect, useRef, useState } from "react";
import { Box, IconButton } from "@chakra-ui/react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import OurStorySection from "../components/OurStorySection";
import EventDetailsSection from "../components/EventDetailsSection";
import LocationSection from "../components/LocationSection";
import DressCodeSection from "../components/DressCodeSection";
import EntourageSection from "../components/EntourageSection";
import RSVPSection from "../components/RSVPSection";
import GiftSection from "../components/GiftSection";
import FAQSection from "../components/FAQSection";
import GalleryBannerSection from "../components/GalleryBannerSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

function InvitationPage() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    const shouldPlay =
      window.sessionStorage.getItem("weddingMusicAutoplay") === "true";

    if (shouldPlay) {
      audio.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false)
      );
      window.sessionStorage.removeItem("weddingMusicAutoplay");
    }
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <Box bg="offWhite" minH="100vh">
      <audio
        ref={audioRef}
        src="/mp3/libu-libung-buwan.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <IconButton
        aria-label={isPlaying ? "Pause music" : "Play music"}
        title={isPlaying ? "Pause music" : "Play music"}
        icon={
          <Box
            as="span"
            fontFamily="heading"
            fontSize="xl"
            lineHeight="1"
            aria-hidden="true"
          >
            {isPlaying ? "Ⅱ" : "♪"}
          </Box>
        }
        onClick={toggleMusic}
        position="fixed"
        right={{ base: 4, md: 6 }}
        bottom={{ base: 4, md: 6 }}
        zIndex="1100"
        isRound
        size="lg"
        colorScheme="sage"
        boxShadow="lg"
      />
      <Navbar />
      <HeroSection />
      <OurStorySection />
      <EventDetailsSection />
      <LocationSection />
      <DressCodeSection />
      <EntourageSection />
      <GalleryBannerSection />
      <GiftSection />
      <RSVPSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </Box>
  );
}

export default InvitationPage;
