import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "AspirantHub | Government exam companion",
  description:
    "Student-first platform to discover exams, check eligibility, and browse trusted resources for SSC, UPSC, Banking, and Railways.",
  metadataBase: new URL("https://www.example.com"),
  openGraph: {
    title: "AspirantHub | Government exam companion",
    description:
      "Discover exams, check eligibility, and explore resources for SSC, UPSC, Banking, and Railways.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <Header />
        <div className="pb-12 pt-4">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
