import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PromptBranch — Git-like Version Control for AI Prompts",
  description: "Branch, merge, and resolve conflicts in your AI prompts. Built for AI product teams who need real version control."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d3b9d2f7-b3d4-43d4-a2a8-08428b393b39"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
