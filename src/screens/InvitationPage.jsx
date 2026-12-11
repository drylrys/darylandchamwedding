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
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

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

  const seekMusic = (event) => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextTime = Number(event.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <Box bg="offWhite" minH="100vh">
      <audio
        ref={audioRef}
        src="/mp3/libu-libung-buwan.mp3"
        loop
        preload="auto"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <Box className="music-player" aria-label="Wedding music player">
        <Box className="music-player__info">
          <span
            className={`music-player__note${isPlaying ? " is-playing" : ""}`}
            aria-hidden="true"
          >
            ♪
          </span>
          <span className="music-player__label">
            <strong>Our song</strong>
            <small>{isPlaying ? "Now playing" : "A little music"}</small>
          </span>
          {isPlaying && (
            <span className="music-player__bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          )}
        </Box>
        <Box className="music-player__timeline">
          <input
            className="music-player__seek"
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={Math.min(currentTime, duration || 0)}
            onChange={seekMusic}
            aria-label="Seek through wedding music"
            aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
            disabled={!duration}
            style={{
              "--seek-progress": `${duration ? (currentTime / duration) * 100 : 0}%`,
            }}
          />
          <span className="music-player__time" aria-hidden="true">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </span>
        </Box>
        <IconButton
          className="music-player__toggle"
          aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
          title={isPlaying ? "Pause music" : "Play music"}
          icon={
            <Box as="span" fontSize="md" lineHeight="1" aria-hidden="true">
              {isPlaying ? "Ⅱ" : "▶"}
            </Box>
          }
          onClick={toggleMusic}
          isRound
          size="sm"
          colorScheme="sage"
        />
      </Box>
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
