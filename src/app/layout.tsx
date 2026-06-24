import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Sora } from "next/font/google";
import { TechBackground } from "@/components/ui/TechBackground";
import "./globals.css";

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Healphia",
  description:
    "Terapisti merkeze alan, ekol bazlı derin AI analiz sunan, KVKK-native bölgesel klinik zeka platformu.",
  metadataBase: new URL("https://healphia.com"),
  openGraph: {
    title: "Healphia",
    description:
      "Psikoterapi süreçlerini AI ile dönüştürüyoruz. Terapist-önce, KVKK-native klinik zeka platformu.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${sora.variable} ${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-[var(--text-primary)] font-body">
        <TechBackground />
        <div className="relative z-10 flex min-h-full flex-col">{children}</div>
      </body>
    </html>
  );
}
