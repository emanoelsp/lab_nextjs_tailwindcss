import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const skia = localFont({
  src: "./fonts/Skia.ttf",
  variable: "--font-manrope",
  display: "swap",
});

const newYork = localFont({
  src: "./fonts/NewYork.ttf",
  variable: "--font-space-grotesk",
  display: "swap",
});

const monaco = localFont({
  src: "./fonts/Monaco.ttf",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Site Didático | Next.js + Tailwind CSS",
  description:
    "Landing page didática que demonstra, em português, as principais técnicas de Next.js e Tailwind CSS vistas em aula.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${skia.variable} ${newYork.variable} ${monaco.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-foreground">{children}</body>
    </html>
  );
}
