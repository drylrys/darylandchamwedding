"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Box } from "@chakra-ui/react";

function LandingInvitation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Box as="main" className="invitation-landing">
      <div className={`envelope-stage${isOpen ? " is-open" : ""}`}>
        <div className="envelope-shadow" />
        <div className="envelope">
          <div className="envelope-back" />

          <article className="invitation-letter" aria-hidden={!isOpen}>
            <div className="letter-rule" />
            <p className="letter-kicker">Together with their families</p>
            <Image
              className="letter-monogram"
              src="/images/DC-Monogram.png"
              alt="Daryl and Cham monogram"
              width={54}
              height={54}
              priority
            />
            <h2>
              Daryl <span>&amp;</span> Cham
            </h2>
            <p className="letter-copy">
              joyfully invite you to celebrate their wedding
            </p>
            <p className="letter-date">
              March 7, 2027 <span>·</span> Oasis Manila
            </p>
            <Link
              className="letter-link"
              href="/invitation"
              tabIndex={isOpen ? 0 : -1}
              onClick={() =>
                window.sessionStorage.setItem("weddingMusicAutoplay", "true")
              }
            >
              Open Invitation <span aria-hidden="true">↗</span>
            </Link>
            <div className="letter-rule letter-rule-bottom" />
          </article>

          <div className="envelope-side-fold envelope-side-left" />
          <div className="envelope-side-fold envelope-side-right" />
          <div className="envelope-bottom-fold" />
          <div className="envelope-address" aria-hidden="true">
            <span>With love,</span>
            <strong>Daryl &amp; Cham</strong>
          </div>
          <div className="envelope-flap" />

          <button
            className="envelope-seal"
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open the wedding invitation"
            aria-expanded={isOpen}
            disabled={isOpen}
          >
            <Image
              src="/images/DC-Monogram.png"
              alt=""
              width={56}
              height={56}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <p className="landing-footer">With joy, we invite you to share our day</p>
    </Box>
  );
}

export default LandingInvitation;
