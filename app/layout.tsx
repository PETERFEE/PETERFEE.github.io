import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Computer Engineering`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "embedded systems", "PCB design", "ROS 2", "SystemVerilog", "UVM",
    "design verification", "RTL design", "FPGA", "FreeRTOS", "STM32",
  ],
  authors: [{ name: site.fullName, url: site.links.github }],
  openGraph: {
    type: "website",
    title: `${site.name} | Computer Engineering`,
    description: site.description,
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
