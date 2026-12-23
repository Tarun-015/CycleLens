import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CycleLens | Understand Your Cycle",
  description:
    "A women's health platform for menstrual health awareness and pattern insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}