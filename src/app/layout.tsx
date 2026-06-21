import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif-editor",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans-editor",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sheetal Ashray | Premium Book Promotions, PR & Media Agency",
  description: "A high-end digital PR, publishing, and media marketing agency serving authors, publishers, thought leaders, and entertainment projects. We amplify stories, build influence, and scale reach.",
  keywords: [
    "Book Promotions",
    "PR Agency",
    "Author Branding",
    "Media Visibility",
    "Global Book Distribution",
    "Movie Marketing",
    "Magazine Featuring",
    "Book Launches",
    "Sheetal Ashray"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${plusJakarta.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
