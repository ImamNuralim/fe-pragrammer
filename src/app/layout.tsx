import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Made Resto",
  description: "POS System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <div className="flex min-h-screen w-full">
          <Sidebar />
          <main className="flex-1 overflow-hidden w-0">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}