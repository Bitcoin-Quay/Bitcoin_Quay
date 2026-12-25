import {
  ogContentType,
  ogSize,
  renderLocalizedOgImage,
} from "@/lib/og-image";

export const alt =
  "Bitcoin Quay — Verify Bitcoin transactions for yourself. Not a certification.";
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderLocalizedOgImage("en");
}