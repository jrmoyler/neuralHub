import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeuralHub — AI Education Platform",
  description: "Master AI with professional tools, prompt libraries, and expert community access.",
  keywords: "AI education, prompt library, AI tools, color encyclopedia, Google AI",
  openGraph: {
    title: "NeuralHub — AI Education Platform",
    description: "Master AI with professional tools, prompt libraries, and expert community access.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
