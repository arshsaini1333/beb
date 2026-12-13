import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Overlays } from "@/components/Overlays";
import { Cursor, Intro } from "@/components/fx";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "BEB — Bold Elegant Beauty | Skincare, Makeup & Keratin Hair Care",
    template: "%s | BEB — Bold Elegant Beauty",
  },
  description:
    "Shop BEB Bold Elegant Beauty: India's first keratin straightening shampoo & conditioner, salon-grade hair treatments, brightening face washes, HD foundation and more.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Overlays />
        <Cursor />
        <Intro />
      </body>
    </html>
  );
}
