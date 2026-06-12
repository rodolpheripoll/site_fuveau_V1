import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "POP | Boulangerie artisanale à Fuveau",
    template: "%s | POP Boulangerie",
  },
  description:
    "Boulangerie artisanale POP à Fuveau. Pains, viennoiseries, pâtisseries faits maison. L'artisanat boulanger dans ce qu'il a de plus vivant.",
  keywords: ["boulangerie", "Fuveau", "artisan", "pain", "viennoiserie", "pâtisserie"],
  openGraph: {
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${sourceSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
