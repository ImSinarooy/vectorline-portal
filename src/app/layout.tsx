import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { ContactModalProvider } from "@/components/layout/ContactModalProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vectorline — Espace client",
  description:
    "Portail client Vectorline : suivi de projets, documents techniques et validations.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="min-h-screen bg-surface-muted font-sans text-ink-900 antialiased">
        <ContactModalProvider>
          <Sidebar />
          <main className="ml-sidebar min-h-screen">
            <div className="mx-auto w-full max-w-content px-10 py-9">
              {children}
            </div>
          </main>
        </ContactModalProvider>
      </body>
    </html>
  );
}
