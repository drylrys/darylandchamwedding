"use client";

import {
  Box,
  Button,
  Collapse,
  Container,
  Flex,
  HStack,
  IconButton,
  Image,
  Link,
  Text,
  VStack
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import { useEffect, useMemo, useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "#home", type: "section" },
  { label: "Story", href: "#story", type: "section" },
  { label: "Details", href: "#details", type: "section" },
  { label: "Entourage", href: "#entourage", type: "section" },
  { label: "RSVP", href: "#rsvp", type: "section" },
  { label: "FAQ", href: "#faq", type: "section" },
  { label: "Gallery", href: "/gallery", type: "route" }
];

function Navbar() {
  const pathname = usePathname();
  const [hasMounted, setHasMounted] = useState(false);
  const isInvitationPage = hasMounted && pathname === "/invitation";
  const sectionIds = useMemo(
    () =>
      navItems
        .filter((item) => item.type === "section")
        .map((item) => item.href.replace("#", "")),
    []
  );
  const [activeSection, setActiveSection] = useState(
    isInvitationPage ? "home" : "gallery"
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!isInvitationPage) {
      setActiveSection(pathname === "/gallery" ? "gallery" : "");
      return undefined;
    }

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 140;
      let currentSection = sectionIds[0] || "home";

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) {
          return;
        }

        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          currentSection = id;
        }
      });

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (nearBottom && sectionIds.length > 0) {
        currentSection = sectionIds[sectionIds.length - 1];
      }

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [isInvitationPage, pathname, sectionIds]);

  const getItemHref = (item) => {
    if (item.type === "route") {
      return item.href;
    }

    if (isInvitationPage) {
      return item.href;
    }

    return `/invitation${item.href}`;
  };

  const isItemActive = (item) => {
    if (item.type === "route") {
      return hasMounted && pathname === item.href;
    }

    return isInvitationPage && activeSection === item.href.slice(1);
  };

  const handleMobileNavClick = (event, item) => {
    setMobileMenuOpen(false);

    if (!isInvitationPage || item.type !== "section") return;

    event.preventDefault();
    const sectionId = item.href.slice(1);
    window.history.pushState(null, "", item.href);
    window.setTimeout(() => {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 220);
  };

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="1000"
      bg="rgba(245, 248, 244, 0.95)"
      borderBottom="1px solid"
      borderColor="sage.100"
      backdropFilter="blur(8px)"
    >
      <Container maxW="6xl" px={{ base: 4, md: 8 }}>
        <Flex h="72px" align="center" justify="space-between" gap={4}>
          <HStack spacing={2} align="center">
            <Image
              src="/images/DC-Monogram.png"
              alt="D&C monogram"
              w={{ base: "52px", md: "62px" }}
              h={{ base: "52px", md: "62px" }}
              objectFit="contain"
              flexShrink={0}
            />

            <Text
              fontFamily="heading"
              fontSize={{ base: "xl", md: "2xl" }}
              color="sage.800"
              letterSpacing="0.03em"
            >
              Daryl & Cham
            </Text>
          </HStack>
          <HStack
            spacing={{ base: 2, md: 6 }}
            display={{ base: "none", md: "flex" }}
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                as={
                  item.type === "route" || !isInvitationPage
                    ? NextLink
                    : undefined
                }
                href={getItemHref(item)}
                position="relative"
                fontSize="sm"
                color={isItemActive(item) ? "sage.800" : "black"}
                fontWeight={isItemActive(item) ? "semibold" : "medium"}
                pb={1}
                transition="color .25s ease"
                _hover={{ color: "sage.700", textDecoration: "none" }}
                _after={{
                  content: '""',
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  height: "2px",
                  width: "100%",
                  bg: "sage.600",
                  borderRadius: "full",
                  transform: isItemActive(item) ? "scaleX(1)" : "scaleX(0)",
                  transformOrigin: "center",
                  transition: "transform .3s ease"
                }}
              >
                {item.label}
              </Link>
            ))}
            <Button
              as={NextLink}
              href="/invitation#rsvp"
              size="sm"
              colorScheme="sage"
              variant="solid"
            >
              RSVP
            </Button>
          </HStack>
          <HStack display={{ base: "flex", md: "none" }} spacing={2}>
            <Button
              as={NextLink}
              href="/invitation#rsvp"
              size="sm"
              colorScheme="sage"
            >
              RSVP
            </Button>
            <IconButton
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              icon={<HamburgerIcon />}
              variant="ghost"
              onClick={() => setMobileMenuOpen((open) => !open)}
            />
          </HStack>
        </Flex>
        <Collapse in={mobileMenuOpen} animateOpacity>
          <VStack
            align="stretch"
            spacing={0}
            display={{ base: "flex", md: "none" }}
            pb={3}
            borderTop="1px solid"
            borderColor="sage.100"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                as={
                  item.type === "route" || !isInvitationPage
                    ? NextLink
                    : undefined
                }
                href={getItemHref(item)}
                px={3}
                py={3}
                borderBottom="1px solid"
                borderColor="sage.100"
                color={isItemActive(item) ? "sage.800" : "sage.700"}
                fontWeight={isItemActive(item) ? "semibold" : "medium"}
                _hover={{ bg: "sage.50", textDecoration: "none" }}
                onClick={(event) => handleMobileNavClick(event, item)}
              >
                {item.label}
              </Link>
            ))}
          </VStack>
        </Collapse>
      </Container>
    </Box>
  );
}

export default Navbar;
