import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { OrganizationSchema, WebsiteSchema } from "@/components/schema";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const viewport: Viewport = { themeColor: "#ffb021" };

export const metadata: Metadata = {
  title: {
    default:
      "Kolimo Multimedia · Creative Agency & Media Company in Nigeria",
    template: "%s · Kolimo Multimedia",
  },
  description: site.description,
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Creative Agency",
  openGraph: {
    title:
      "Kolimo Multimedia · Creative Agency & Media Company in Nigeria",
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kolimo Multimedia · Creative Agency & Media Company in Nigeria",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: "Zq7ynr3yC9HizqUTpWwY8A4tFybHpBqz4EmqUC4yrRo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-NG"
      className={`${archivo.variable} h-full`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <OrganizationSchema />
        <WebsiteSchema />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
