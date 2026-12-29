import type { Metadata } from "next";
import { PrivatePage } from "@/components/private-page";

export const metadata: Metadata = {
  title: "Private",
  description: "Password-protected page.",
  robots: { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function Page() {
  return (
    <main className="page-width" id="main" tabIndex={-1}>
      <PrivatePage />
    </main>
  );
}
