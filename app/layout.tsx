import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nexora Imports",
  description:
    "Importação sob demanda da China para empresas de todos os portes.",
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