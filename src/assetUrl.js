// Paths in the JSON are relative to /public, e.g. "images/projects/app.png".
export function assetUrl(src) {
  return `${import.meta.env.BASE_URL}${src}`;
}
