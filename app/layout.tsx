import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { OrganizationSchema, WebsiteSchema, ServiceSchema } from "@/components/seo/StructuredData";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CodersHive - Take Your Indian Business Global",
    template: "%s | CodersHive",
  },
  description:
    "CodersHive helps Indian businesses expand globally to US, UK, UAE, and Singapore markets. International incorporation, cross-border payments, global infrastructure, and international marketing.",
  keywords: [
    "Indian business expansion",
    "international company registration",
    "cross-border payments India",
    "Stripe Atlas India",
    "global D2C marketing",
    "international payment gateway setup",
  ],
  authors: [{ name: "CodersHive" }],
  creator: "CodersHive",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codershive.in",
    siteName: "CodersHive",
    title: "CodersHive - Take Your Indian Business Global",
    description:
      "Your trusted partner for taking Indian businesses global. Expand to US, UK, UAE, and Singapore markets.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CodersHive - Take Your Indian Business Global",
    description:
      "Your trusted partner for taking Indian businesses global. Expand to US, UK, UAE, and Singapore markets.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <OrganizationSchema />
        <WebsiteSchema />
        <ServiceSchema />
      </head>
      <body
        className={`${inter.variable} ${jakarta.variable} font-sans antialiased bg-[#0A1628] text-white min-h-screen`}
      >
        <Header />
        <main className="pt-16 lg:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
