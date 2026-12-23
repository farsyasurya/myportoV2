import { createOgImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "Muhammad Farsya Surya — Full Stack Developer Portfolio";
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return createOgImage();
}
