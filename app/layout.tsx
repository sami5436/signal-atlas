import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

const socialDescription = "A living field guide to Artemis, Gateway, Moonbase plans, and the beautifully weird systems behind a lunar home.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (host ? `${protocol}://${host}` : "https://signal-atlas.vercel.app");

  return {
    title: "Signal Atlas — Artemis Field Notes",
    description: socialDescription,
    applicationName: "Signal Atlas",
    icons: { icon: "/icon.svg" },
    metadataBase: new URL(siteUrl),
    openGraph: {
      type: "website",
      url: "/",
      siteName: "Signal Atlas",
      title: "Signal Atlas — Artemis Field Notes",
      description: socialDescription,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Signal Atlas — Artemis Field Notes" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Signal Atlas — Artemis Field Notes",
      description: socialDescription,
      images: ["/opengraph-image"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#10100e",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
