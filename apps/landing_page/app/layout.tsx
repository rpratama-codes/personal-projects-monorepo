import type { Metadata } from "next";
import "./globals.sass";

export const metadata: Metadata = {
  title: "Rizqi Pratama",
  description: "Rizqi Pratama Portal Site.",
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
