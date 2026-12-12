/** Prefix internal paths with the deploy base path (e.g. GitHub Pages serves under /<repo>). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function href(path: string): string {
  if (path.startsWith("#")) path = `/${path}`;
  return path.startsWith("/") ? `${BASE_PATH}${path}` : path;
}
