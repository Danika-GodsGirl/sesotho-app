import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { Nav, TopBar } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Bua: learn Sesotho together",
  description: "A family app for learning Sesotho: read, write, understand and speak.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icons/icon-192.png", apple: "/icons/icon-192.png" },
  appleWebApp: { capable: true, title: "Bua", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#1f3a5f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <TopBar />
          <main className="main">{children}</main>
          <Nav />
        </AppProvider>
      </body>
    </html>
  );
}
