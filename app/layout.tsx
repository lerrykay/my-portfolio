
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"),

  title: {
    default: "Adeniyi Olalekan | Mechatronics Engineer & Software Developer",
    template: "%s | Adeniyi Olalekan",
  },

  description:
    "Adeniyi Olalekan is a Mechatronics Engineer and Software Developer passionate about building modern web applications, embedded systems, automation, and intelligent technologies.",

  keywords: [
    "Adeniyi Olalekan",
    "Mechatronics Engineer",
    "Software Developer",
    "React Developer",
    "Next.js Developer",
    "Embedded Systems",
    "Web Development",
  ],

  authors: [{ name: "Adeniyi Olalekan" }],

openGraph: {
  title: "Adeniyi Olalekan | Mechatronics Engineer & Software Developer",
  description:
    "Explore my projects, engineering background, and software development journey.",
  url: "https://your-domain.com",
  siteName: "Adeniyi Olalekan Portfolio",
  type: "website",
  images: [
    {
      url: "/og-image.png",
      width: 1648,
      height: 928,
      alt: "Adeniyi Olalekan Portfolio",
    },
  ],
},

twitter: {
  card: "summary_large_image",
  title: "Adeniyi Olalekan | Portfolio",
  description:
    "Mechatronics Engineer and Software Developer building practical technology.",
  images: ["/og-image.png"],
},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
