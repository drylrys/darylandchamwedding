import { Box } from "@chakra-ui/react";
import Footer from "../../components/Footer";
import LoveStoryTimeline from "../../components/LoveStoryTimeline";
import Navbar from "../../components/Navbar";

export default function StoryPage() {
  return (
    <Box bg="offWhite" minH="100vh">
      <Navbar />
      <LoveStoryTimeline />
      <Footer />
    </Box>
  );
}
