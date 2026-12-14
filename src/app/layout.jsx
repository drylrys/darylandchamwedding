import Providers from "./providers";
import MusicPlayer from "../components/MusicPlayer";
import "./globals.css";

const siteUrl = "https://www.darylandcham-wedding.com";
const facebookAppId = process.env.NEXT_PUBLIC_FACEBOOK_APP_ID;

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: "Daryl & Cham | Wedding",

  description:
    "Wedding website for Daryl & Cham — March 7, 2027 at Oasis Manila, a romantic garden wedding in Manila, Philippines.",

  icons: {
    icon: "/images/DC-Monogram.png",
    apple: "/images/DC-Monogram.png"
  },

  openGraph: {
    url: siteUrl,
    title: "Daryl & Cham | Wedding",
    description: "Join Daryl & Cham on March 7, 2027 at Oasis Manila.",
    type: "website",
    images: [
      {
        url: "https://www.darylandcham-wedding.com/images/social-preview-optimized.jpg",
        width: 1200,
        height: 630,
        alt: "Daryl and Cham's wedding at Oasis Manila on March 7, 2027"
      }
    ]
  },

  twitter: {
    card: "summary_large_image",
    images: [
      "https://www.darylandcham-wedding.com/images/social-preview-optimized.jpg"
    ]
  },

  ...(facebookAppId
    ? {
        other: {
          "fb:app_id": facebookAppId
        }
      }
    : {})
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <Providers>
          {children}
          <MusicPlayer />
        </Providers>
      </body>
    </html>
  );
}
