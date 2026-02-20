import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hermann | Founder, Engineer & Creative",
  description: "Portfolio of a Founder leading Fitmy and My Padi, blending software engineering with cinematic storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-forest-green selection:text-white">
        {children}
      </body>
    </html>
  );
}
