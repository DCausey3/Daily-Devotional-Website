import type { Metadata } from "next";
import "../src/index.css";

export const metadata: Metadata = {
  title: "Pastor K | Daily Devotionals",
  description: "Daily encouragement to help you slow down, hear God clearly, and walk faithfully.",
  icons: {
    icon: "/1795133283446.png",
    apple: "/1795133283446.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
