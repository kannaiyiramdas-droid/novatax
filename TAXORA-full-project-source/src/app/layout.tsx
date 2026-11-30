import type { Metadata } from "next";
import "./globals.css";
import LiquidCursorReveal from "@/components/liquid-cursor-reveal";

export const metadata: Metadata = {
  title: "TAXORA | Tax Compliance Workspace",
  description: "A secure workspace for GST and tax compliance operations."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LiquidCursorReveal />
        {children}
      </body>
    </html>
  );
}
