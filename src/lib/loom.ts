export function loomEmbedUrl(shareUrl: string): string {
  return shareUrl.replace("/share/", "/embed/");
}
