import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LinkedIn City Map — Network Visualization",
  description:
    "Visualize your LinkedIn network on a world map. See where your connections are, filter by role and city, and find contacts instantly.",
  keywords: ["LinkedIn", "network", "map", "visualization", "contacts", "city"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
