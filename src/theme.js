import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    white: "#FAF9F6",
    offWhite: "#FAF9F6",
    lightSage: "#DBE4D9",
    sageGreen: "#8EA58C",
    evergreen: "#344C3D",
    sage: {
      50: "#FAF9F6",
      100: "#DBE4D9",
      200: "#DBE4D9",
      300: "#8EA58C",
      400: "#8EA58C",
      500: "#8EA58C",
      600: "#344C3D",
      700: "#344C3D",
      800: "#344C3D",
      900: "#344C3D"
    },
    gold: {
      500: "#b89b5e"
    }
  },
  fonts: {
    heading: "'Cormorant Garamond', Georgia, serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
  },
  styles: {
    global: {
      "html, body": {
        bg: "sage.50",
        color: "black",
        scrollBehavior: "smooth"
      },
      "*::placeholder": {
        color: "sage.600"
      }
    }
  },
  components: {
    Button: {
      baseStyle: {
        borderRadius: "full",
        fontWeight: "semibold",
        color: "offWhite",
        bg: "evergreen",
        borderColor: "evergreen"
      },
      variants: {
        solid: {
          color: "offWhite",
          bg: "evergreen",
          borderColor: "evergreen",
          _hover: {
            color: "evergreen",
            bg: "lightSage",
            borderColor: "lightSage"
          }
        },
        outline: {
          color: "offWhite",
          bg: "evergreen",
          borderColor: "evergreen",
          _hover: {
            color: "evergreen",
            bg: "lightSage",
            borderColor: "lightSage"
          }
        },
        ghost: {
          color: "offWhite",
          bg: "evergreen",
          borderColor: "evergreen",
          _hover: {
            color: "evergreen",
            bg: "lightSage",
            borderColor: "lightSage"
          }
        }
      }
    }
  }
});

export default theme;
