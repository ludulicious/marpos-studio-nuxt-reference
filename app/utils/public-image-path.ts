/** Convert Marpos Studio's repository paths to URLs served by Nuxt. */
export function publicImagePath(src: string): string {
  return src.replace(/^\/src\/assets\//, "/");
}
