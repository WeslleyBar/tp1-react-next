import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import { Navbar } from "@/app/components/Navbar/Navbar";

export const metadata: Metadata = {
  title: "WA Loja",
  description: "Trabalho Prático 1 de React e Next.js",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <Navbar />
        <main className="container pb-5">{children}</main>
      </body>
    </html>
  );
}
