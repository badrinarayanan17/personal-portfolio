/**
 * Prefix a path in /public with the site's base path, so images still load
 * when the site is served from a sub-folder (e.g. GitHub Pages:
 * https://<user>.github.io/<repo>/). On Vercel the base path is empty.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  return path.startsWith("/") ? `${basePath}${path}` : path;
}
