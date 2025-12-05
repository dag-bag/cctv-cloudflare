type SitemapId = { id: number };

export async function generateSitemaps(): Promise<SitemapId[]> {
  return [];
}

export default async function generateSitemap(opts?: { id?: number }): Promise<Array<{ url: string }>> {
  if (opts?.id) {
    // noop to satisfy linters/types
  }
  return [];
}
