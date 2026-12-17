/**
 * Resolves public asset paths safely across both root deployments (Netlify, Vercel,
 * Cloudflare Pages) and subpath deployments (GitHub Pages).
 */
export function assetUrl(relativePath: string): string {
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}
