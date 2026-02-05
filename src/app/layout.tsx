import type { Metadata } from "next";
import { Prompt, Noto_Serif_Thai } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const notoSerifThai = Noto_Serif_Thai({
  variable: "--font-noto-serif",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "JINZI Shabu | ระดับพรีเมี่ยม กระบี่",
  description: "ร้านชาบูสไตล์จีน-ไทย ระดับพรีเมี่ยม ณ กระบี่ ให้บริการฟุจิกุ เนื้อวากิวคุณภาพสูง อาหารทะเลสดใหม่ ในราคาที่คุ้มค่า",
  keywords: ["ชาบู", "ชาบูกระบี่", "JINZI", "金子", "ฟุจิกุ", "shabu krabi", "ร้านชาบู", "อาหารจีน"],
  openGraph: {
    title: "JINZI Shabu | ระดับพรีเมี่ยม",
    description: "เสิร์ฟฟุจิกุ สุขไม่อั้น ประสบการณ์ชาบูระดับพรีเมี่ยม ณ กระบี่",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="scroll-smooth">
      <body
        className={`${prompt.variable} ${notoSerifThai.variable} antialiased bg-black text-white`}
        style={{ fontFamily: "'Prompt', sans-serif" }}
      >
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
