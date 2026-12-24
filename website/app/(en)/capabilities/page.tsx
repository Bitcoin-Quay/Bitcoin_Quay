import type { Metadata } from "next";

import { CapabilitiesView } from "@/components/views/capabilities-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("capabilities", "en");

export default function CapabilitiesPage() {
  return <CapabilitiesView locale="en" />;
}