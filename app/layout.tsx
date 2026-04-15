import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nirvan.dev — Backend Engineer",
  description: "Backend Engineer & Systems Enthusiast. Distributed systems, scalable architecture, and DSA.",
  keywords: ["backend engineer", "distributed systems", "Node.js", "TypeScript", "Redis", "portfolio"],
  authors: [{ name: "Nirvan" }],
  openGraph: {
    title: "Nirvan.dev — Backend Engineer",
    description: "Backend Engineer & Systems Enthusiast. Distributed systems, scalable architecture, and DSA.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
