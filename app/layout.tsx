import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Lifeline — Blood Donation Network",
  description:
    "Find blood donors, share donation requests, and support a community that saves lives.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
