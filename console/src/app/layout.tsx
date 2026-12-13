import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bitcoin Quay lab",
  description: "Loopback credit-union governance lab. LAB · Governance only.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <div className="lab-banner">LAB · Governance only</div>
        {children}
      </body>
    </html>
  );
}
