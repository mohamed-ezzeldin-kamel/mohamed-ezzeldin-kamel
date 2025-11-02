import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "كورس التسويق الرقمي للعقارات | محمد عز الدين كامل",
  description: "كورس احترافي شامل في التسويق الرقمي للعقارات - تعلم استراتيجيات التسويق الحديثة لزيادة مبيعاتك العقارية",
  keywords: "التسويق الرقمي, العقارات, كورس تسويق, محمد عز الدين كامل",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
