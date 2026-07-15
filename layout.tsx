import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://valentinagiraldo-abogada.com"),
  title: {
    default: "Valentina Giraldo | Abogada SG-SST — Asesoría jurídica por horas",
    template: "%s | Valentina Giraldo, Abogada SG-SST",
  },
  description:
    "Asesoría jurídica por horas en Seguridad y Salud en el Trabajo (SG-SST) para empresas: COPASST, comité de convivencia, investigación de accidentes, gestión documental, capacitaciones y cumplimiento normativo.",
  keywords: [
    "abogada SG-SST",
    "asesoría jurídica SST",
    "seguridad y salud en el trabajo",
    "COPASST",
    "comité de convivencia laboral",
    "asesoría jurídica por horas",
    "cumplimiento normativo SST",
    "Decreto 1072 de 2015",
    "Resolución 0312 de 2019",
  ],
  authors: [{ name: "Valentina Giraldo" }],
  openGraph: {
    title: "Valentina Giraldo | Abogada SG-SST",
    description:
      "Asesoría jurídica por horas en Seguridad y Salud en el Trabajo para empresas. Cumplimiento normativo, documentación y capacitaciones.",
    type: "website",
    locale: "es_CO",
    images: ["/images/valentina-giraldo.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased bg-white text-navy">
        {children}
      </body>
    </html>
  );
}
