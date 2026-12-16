"use client";

import { useEffect, useRef, useState } from "react";
import { Box, IconButton } from "@chakra-ui/react";
import { usePathname } from "next/navigation";

function MusicPlayer() {
  const pathname = usePathname();
  const keepMusicMounted =
    pathname === "/invitation" ||
    pathname === "/gallery" ||
    pathname === "/faq" ||
    pathname === "/story";
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (!keepMusicMounted) {
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    const shouldPlay =
      window.sessionStorage.getItem("weddingMusicAutoplay") === "true";

    if (shouldPlay) {
      audio.play().catch(() => setIsPlaying(false));
      window.sessionStorage.removeItem("weddingMusicAutoplay");
    }
  }, [keepMusicMounted, pathname]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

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

  if (!keepMusicMounted) return null;

  return (
    <>
      <audio
        ref={audioRef}
        src="/mp3/libu-libung-buwan.mp3"
        loop
        preload="auto"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <Box
        className={`music-player${isExpanded ? " is-expanded" : ""}${isPlaying ? " is-playing" : ""}`}
        aria-label="Wedding music player"
      >
        <button
          className="music-player__expand"
          type="button"
          aria-label="Show music player controls"
          onClick={() => setIsExpanded(true)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </button>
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
            <Box as="span" display="grid" placeItems="center" aria-hidden="true">
              {isPlaying ? (
                <svg viewBox="0 0 24 24" className="music-player__icon is-playing">
                  <path d="M8 5v14M16 5v14" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="music-player__icon is-paused">
                  <path d="m8 5 12 7-12 7z" />
                </svg>
              )}
            </Box>
          }
          onClick={toggleMusic}
          isRound
          size="sm"
          colorScheme="sage"
        />
        <button
          className="music-player__collapse"
          type="button"
          aria-label="Collapse music player"
          onClick={() => setIsExpanded(false)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </Box>
    </>
  );
}

export default MusicPlayer;
