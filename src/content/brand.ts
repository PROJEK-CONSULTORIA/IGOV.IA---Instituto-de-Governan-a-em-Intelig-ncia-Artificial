import logo from "@/assets/igovia-logo-oficial.png.asset.json";

// The custom domain does not serve /__l5e/assets-v1; use the verified asset host.
export const officialLogoUrl = new URL(
  logo.url,
  "https://responsible-ai-lab.lovable.app",
).href;