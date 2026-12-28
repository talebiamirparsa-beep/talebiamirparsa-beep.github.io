export const assets = {
  foundry: "/images/foundry.webp",
  production: "/images/production.webp",
  hammer: "/images/hammer.webp",
  blowbar: "/images/blowbar.webp",
  parts: "/images/parts.webp",
};
export function imageSrc(src: string) {
  // Prefer local public images when path looks like manus-storage or known key
  const key = src.split("/").pop()?.replace(/(_[a-f0-9]+)?\.(webp|jpg|png)$/i, "") as keyof typeof assets | undefined;
  if (key && assets[key]) return assets[key];
  // Fallback: if already a local /images/ path keep it
  if (src.startsWith("/images/")) return src;
  // last resort
  return src.replace("/manus-storage/", "/images/").replace(/_[a-f0-9]+\./, ".");
}
