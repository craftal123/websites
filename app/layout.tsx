import type { Metadata } from "next";
import { Assistant, Rubik } from "next/font/google";
import "./globals.css";

const assistant = Assistant({
  subsets: ["hebrew", "latin"],
  variable: "--font-body",
  display: "swap"
});

const rubik = Rubik({
  subsets: ["hebrew", "latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  title: "\u05D0\u05DC\u05D5\u05E0\u05D9\u05EA\u05D5\u05DF | \u05DC\u05D9\u05E7\u05D5\u05D8 \u05E6\u05DE\u05D7\u05D9 \u05DE\u05E8\u05E4\u05D0",
  description:
    "\u05D0\u05EA\u05E8 \u05EA\u05D3\u05DE\u05D9\u05EA \u05D1\u05E2\u05D1\u05E8\u05D9\u05EA \u05E2\u05D1\u05D5\u05E8 \u05D0\u05DC\u05D5\u05E0\u05D9\u05EA\u05D5\u05DF \u05E2\u05DD \u05D0\u05D6\u05D5\u05E8 \u05E0\u05D9\u05D4\u05D5\u05DC \u05D5\u05D7\u05D9\u05D1\u05D5\u05E8 Supabase."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${assistant.variable} ${rubik.variable}`}>{children}</body>
    </html>
  );
}
