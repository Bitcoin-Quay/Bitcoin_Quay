import type { Locale } from "@/lib/i18n/locales";
import type { SiteDictionary } from "@/lib/i18n/types";

export const SITE_NAME = "Bitcoin Quay";

export const SITE_URL = "https://www.bitcoinquay.com";

export const SITE_TAGLINE =
  "Open-source tools for institutions to run their own Bitcoin node and show how it’s run.";

export const CONTACT_EMAIL = "gil@thebitcoincommons.org";

export const COMMONS_URL = "https://thebitcoincommons.org";

export const UPSTREAM_REPO_URL = "https://github.com/BTCDecoded/blvm";

export const QUAY_REPO_URL = "https://github.com/Bitcoin-Quay/Bitcoin_Quay";

export const QUAY_SECURITY_ADVISORY_URL =
  "https://github.com/Bitcoin-Quay/Bitcoin_Quay/security/advisories/new";

export const COMMONS_SECURITY_URL =
  "https://github.com/BTCDecoded/blvm/blob/main/SECURITY.md";

export const MIT_LICENSE_URL = "https://opensource.org/license/mit";

export const SITE_DATE_PUBLISHED = "2026-11-25";

export const SITE_DATE_MODIFIED = "2026-12-24";

export const DESCRIPTION =
  "Bitcoin Quay helps credit unions and CDFIs run their own Bitcoin node and record who approved each change. It’s open source and built on the Bitcoin Commons BLVM node.";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}

export function buildMailto(subject: string, body: string): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, "%20")}`;
}

export function buildLocalizedMailtos(
  dict: SiteDictionary,
  locale: Locale,
): {
  cuUpdates: string;
  general: string;
} {
  const tag = locale === "en" ? "" : ` · ${locale.toUpperCase()}`;
  const wrapSubject = (subject: string) =>
    `[Bitcoin Quay${tag}] ${subject.replace(/^Bitcoin Quay(?: —)? /, "")}`;

  return {
    cuUpdates: buildMailto(
      wrapSubject(dict.mailto.cuUpdates.subject),
      dict.mailto.cuUpdates.body,
    ),
    general: buildMailto(
      wrapSubject(dict.mailto.general.subject),
      dict.mailto.general.body,
    ),
  };
}
