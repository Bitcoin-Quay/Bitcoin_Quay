import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CapabilitiesView } from "@/components/views/capabilities-view";
import { isNonDefaultLocale } from "@/lib/i18n/locales";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return buildPageMetadata("capabilities", lang);
}

export default async function LangCapabilitiesPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isNonDefaultLocale(lang)) notFound();
  return <CapabilitiesView locale={lang} />;
}