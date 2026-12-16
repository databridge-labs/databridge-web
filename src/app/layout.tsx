import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Navigation from "@/components/navigation";
import { Footer } from "@/components/footer";
import { origin } from "@/lib/product";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "DataBridge — Open-Source Data Integration Engine",
    template: "%s | DataBridge",
  },
  description:
    "Build, transform and execute declarative data pipelines with DataBridge, an open-source data integration engine.",
  icons: { icon: "/brand/logo.png" },
  openGraph: {
    type: "website",
    siteName: "DataBridge",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
