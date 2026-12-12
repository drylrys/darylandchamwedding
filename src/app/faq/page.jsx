"use client";

import { Box } from "@chakra-ui/react";
import FAQSection from "../../components/FAQSection";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

export default function FAQPage() {
  return (
    <Box bg="offWhite" minH="100vh">
      <Navbar />
      <FAQSection fullPage />
      <Footer />
    </Box>
  );
}
