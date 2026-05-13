import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maison Noir - Estudio de Beleza",
  description:
    "Salao premium feminino em Curitiba para coloracao, corte, tratamento e alisamento com direcao de identidade.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
