import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Playfair_Display } from "next/font/google";



export const metadata: Metadata = {
  title: 'Baobab Traditional Restaurant | Authentic Ghanaian Dining',
  description: 'Experience rich traditional Ghanaian flavors, generous portions, and the warm atmosphere at Baobab, Accra\'s most loved local restaurant. Reserve your table or order online.',
  openGraph: {
    "title": "Baobab Traditional Restaurant | Authentic Ghanaian Dining",
    "description": "Experience rich traditional Ghanaian flavors, generous portions, and the warm atmosphere at Baobab, Accra's most loved local restaurant. Reserve your table or order online.",
    "url": "/",
    "siteName": "Baobab Traditional Restaurant",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/traditional-indian-dish-with-rice-chicken-close-up_23-2148294955.jpg",
        "alt": "Authentic Ghanaian dishes"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Baobab Traditional Restaurant | Authentic Ghanaian Dining",
    "description": "Experience rich traditional Ghanaian flavors, generous portions, and the warm atmosphere at Baobab, Accra's most loved local restaurant. Reserve your table or order online.",
    "images": [
      "http://img.b2bpic.net/free-photo/traditional-indian-dish-with-rice-chicken-close-up_23-2148294955.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"]
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${playfairDisplay.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
