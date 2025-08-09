import type { Metadata } from "next";
import "@/styles/globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Inter, Poppins } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400","600","700"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "Leandro Flores | Portfolio",
  description: "Desarrollador web • Full‑Stack • Estudiante avanzado de Ing. Electrónica.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <Header />
        <main className="flex-1 container-page">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
