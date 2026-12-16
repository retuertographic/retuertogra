import { GTM_HEAD_SCRIPT } from "@/analytics/gtm";
import { CONSENT_HEAD_SCRIPT } from "@/consent/store";
import type { Metadata } from "next";
import { siteVerification } from "@/config/site";
import { notFound } from "next/navigation";
import { fontVariables } from "@/components/layout/fonts";
import { allSegments, resolveSegment } from "@/i18n/routing";
import { englishBlogSegments } from "@/blog/registry";
import { aboutSlug } from "@/about/routes";
import { thanksSlug } from "@/thanks/routes";
import { englishCasesSegment } from "@/cases/routes";
import { englishIndustriesSegment } from "@/industries/routes";
import { englishLegalSegments } from "@/legal/registry";
import "../../globals.css";

// Root layout for every prefixed area: /es and /de (main site), /shop, /tienda,
// /laden (shop) and the English legal, blog and glossary pages (/privacy-policy, /blog…). The segment
// decides <html lang>.
export function generateStaticParams() {
  return [...allSegments(), ...englishLegalSegments(), ...englishBlogSegments(), englishIndustriesSegment(), englishCasesSegment(), aboutSlug.en, thanksSlug.en].map((segment) => ({ segment }));
}

export const dynamicParams = false;

export const metadata: Metadata = {
  verification: {
    google: siteVerification.google,
    ...(siteVerification.bing && { other: { "msvalidate.01": siteVerification.bing } }),
  },
};

export default async function SegmentRootLayout({ children, params }: LayoutProps<"/[segment]">) {
  const { segment } = await params;
  const resolved = resolveSegment(segment) ?? ([...englishLegalSegments(), ...englishBlogSegments(), englishIndustriesSegment(), englishCasesSegment(), aboutSlug.en, thanksSlug.en].includes(segment) ? { locale: "en" } : null);
  if (!resolved) notFound();

  return (
    <html lang={resolved.locale} className={`${fontVariables} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: CONSENT_HEAD_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: GTM_HEAD_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
