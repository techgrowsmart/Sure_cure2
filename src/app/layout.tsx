import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import InteractionFeedback from "@/components/shared/InteractionFeedback";
import AdaptiveAuthenticatedPageShell from "@/components/shared/AdaptiveAuthenticatedPageShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SureCure - Healthcare Platform",
  description: "Multi-role healthcare ecosystem for patients, doctors, vendors, and healthcare providers",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <AdaptiveAuthenticatedPageShell>{children}</AdaptiveAuthenticatedPageShell>
        <InteractionFeedback />
      </body>
    </html>
  );
}
