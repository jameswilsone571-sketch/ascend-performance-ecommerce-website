import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SideRail } from "@/components/SideRail";

export const metadata: Metadata = {
  metadataBase: new URL("https://ascendperformance.co.uk"),
  title: {
    default: "ASCEND PERFORMANCE — Designed to Ascend.",
    template: "%s — ASCEND PERFORMANCE",
  },
  description:
    "ASCEND PERFORMANCE. British men's performance and gym clothing. Designed to ascend. Performance essentials for training and everyday movement.",
  applicationName: "ASCEND PERFORMANCE",
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Barlow:wght@300;400;500;600&display=swap"
        />
      </head>
      <body className="bg-ink text-white antialiased">
        <CartProvider>
          <SideRail />
          <div className="xl:pl-16">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
