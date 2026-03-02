import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hoeft T&M Program Chatbot",
  description: "Ask questions about the Hoeft Technology & Management Program at UIUC",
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

