import { Kanit } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  metadataBase: new URL("https://salaansuk.com"),
  title: {
    default: "สลาลันสุข - ร้านนวดไทยแท้ เพื่อสุขภาพและความผ่อนคลาย",
    template: "%s | สลาลันสุข",
  },
  description:
    "ร้านนวดไทยแท้ บริการนวดไทย นวดเท้า นวดสมุนไพร บรรยากาศผ่อนคลาย ดนตรีบำบัด ช่างนวดผู้เชี่ยวชาญ ราคาเริ่มต้น 250 บาท",
  keywords: [
    "นวดไทย",
    "นวดเท้า",
    "นวดสมุนไพร",
    "บรรยากาศผ่อนคลาย",
    "ดนตรีบำบัด",
    "ช่างนวด",
    "สุขภาพ",
    "ผ่อนคลาย",
    "กรุงเทพฯ",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title: "สลาลันสุข - ร้านนวดไทยแท้",
    description:
      "บริการนวดไทยแท้ บรรยากาศผ่อนคลาย ดนตรีบำบัด ช่างนวดผู้เชี่ยวชาญ",
    url: "/",
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body
        className={`${kanit.variable} font-kanit antialiased`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
