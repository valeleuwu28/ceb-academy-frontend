import { ENV } from "@shared/config/env";

export function resolveAssetUrl(url: string | null | undefined): string {
  if (!url) return "";

  const trimmed = url.trim();
  if (!trimmed) return "";

  if (trimmed.startsWith("data:") || trimmed.startsWith("blob:")) {
    return trimmed;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  if (trimmed.startsWith("/uploads/")) {
    const origin = ENV.API_URL.replace(/\/api\/?$/, "");
    return `${origin}${trimmed}`;
  }

  return trimmed;
}
