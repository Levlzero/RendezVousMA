import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RendezVous.ma — Réservez vos prestations au Maroc",
  description: "Trouvez et réservez facilement vos prestataires de services : coiffure, esthétique, massage, shooting photo et plus. Partout au Maroc.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${plusJakarta.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
