import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/data";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});
const editorial = Instrument_Serif({
  variable: "--font-editorial",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: site.title, template: "%s | Finora" },
  description: site.description,
  applicationName: site.name,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${editorial.variable} scroll-smooth scroll-pt-[120px] motion-reduce:scroll-auto max-[800px]:scroll-pt-[95px]`}
      data-scroll-behavior="smooth"
    >
      <body className="bg-white font-sans text-base leading-[1.7] text-ink antialiased selection:bg-[#c7dcff] selection:text-ink [&_img]:object-cover [&_svg]:shrink-0 [&_button]:cursor-pointer">
        <a
          className="fixed -top-[100px] left-5 z-100 rounded-lg bg-white px-[22px] py-3 text-brand focus:top-3"
          href="#main-content"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
