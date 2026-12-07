import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "بستنی‌فروشی کریستال | منو بستنی",
  description:
    "منوی بستنی‌فروشی کریستال - طعم‌های وانیلی، شکلاتی، پسته‌ای، توت‌فرنگی، قهوه و موز. تجربه‌ای خنک با کریستال‌های متحرک برف.",
  keywords: ["بستنی", "منو بستنی", "بستنی‌فروشی", "ice cream", "کریستال برف"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1a3a6b",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
