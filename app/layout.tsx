import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auto Clean | Estetica Premium",
  description:
    "Estetica automotiva premium em Fortaleza. Polimento, vitrificacao e lavagem detalhada.",
  icons: {
    icon: "/logo.png",
  },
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
