import "./globals.css";
import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Embedded Shopify App UI",
  description: "Lead form builder and admin"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Sidebar />
        <main className="ml-[var(--sidebar-width)] min-h-screen">
          <div className="h-14 border-b border-border flex items-center px-6">
            <h1 className="text-base font-semibold">Embedded App</h1>
          </div>
          <div className="p-6">{children}</div>
        </main>
      </body>
    </html>
  );
}
