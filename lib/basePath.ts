const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prepends the configured GitHub Pages basePath to public asset paths.
 */
export function withBasePath(path: string): string {
  return `${basePath}${path}`;
}
