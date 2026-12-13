import Providers from "./providers";
import MusicPlayer from "../components/MusicPlayer";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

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
    title: "Daryl & Cham | Wedding",
    description: "Join Daryl & Cham on March 7, 2027 at Oasis Manila.",
    type: "website",
    images: [
      {
        url: "/images/DC%20Monogram%20(Letters).png",
        alt: "Daryl and Cham monogram"
      }
    ]
  },
  twitter: {
    card: "summary",
    images: ["/images/DC%20Monogram%20(Letters).png"]
  }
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
