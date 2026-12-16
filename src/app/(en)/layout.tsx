import { GTM_HEAD_SCRIPT } from "@/analytics/gtm";
import { CONSENT_HEAD_SCRIPT } from "@/consent/store";
import type { Metadata } from "next";
import { siteVerification } from "@/config/site";
import { fontVariables } from "@/components/layout/fonts";
import "../globals.css";

export const metadata: Metadata = {
  verification: {
    google: siteVerification.google,
    ...(siteVerification.bing && { other: { "msvalidate.01": siteVerification.bing } }),
  },
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: CONSENT_HEAD_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: GTM_HEAD_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
