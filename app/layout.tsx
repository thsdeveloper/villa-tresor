import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Villa Trésor | Realize Seu Sonho - Casa de Festas em Brasília",
  description:
    "O cenário perfeito em Brasília para celebrações inesquecíveis. Casamentos, 15 anos, eventos corporativos. Elegância, sofisticação e momentos eternos.",
  keywords: [
    "casa de festas brasília",
    "espaço para casamento",
    "festa 15 anos",
    "eventos corporativos",
    "villa tresor",
    "buffet brasília",
  ],
  openGraph: {
    title: "Villa Trésor | Realize Seu Sonho",
    description:
      "O cenário perfeito em Brasília para celebrações inesquecíveis.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Icons&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${playfair.variable} ${montserrat.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
