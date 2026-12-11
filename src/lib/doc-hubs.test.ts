import { describe, it, expect } from 'vitest';
import { DOC_HUBS, docHubsFor } from './doc-hubs';
import { SITE_URL, SITEMAP_SECTIONS, getSitemapSection } from './sitemap';

async function sitemapPaths(): Promise<Set<string>> {
  const paths = new Set<string>();
  for (const section of SITEMAP_SECTIONS) {
    for (const entry of await getSitemapSection(section)) paths.add(entry.url.slice(SITE_URL.length) || '/');
  }
  return paths;
}

describe('узлы по типам документов', () => {
  it('каждая ссылка ведёт на страницу из sitemap — в 404 узел не уводит', async () => {
    const paths = await sitemapPaths();
    for (const hub of DOC_HUBS) {
      for (const link of hub.links) expect(paths.has(link.href), `${hub.id}: ${link.href}`).toBe(true);
    }
  });

  it('в узле минимум две страницы и ни одной дважды', () => {
    for (const hub of DOC_HUBS) {
      expect(hub.links.length, hub.id).toBeGreaterThanOrEqual(2);
      expect(new Set(hub.links.map((link) => link.href)).size, hub.id).toBe(hub.links.length);
    }
  });

  it('идентификаторы узлов уникальны', () => {
    expect(new Set(DOC_HUBS.map((hub) => hub.id)).size).toBe(DOC_HUBS.length);
  });

  it('страница не ссылается сама на себя', () => {
    for (const { links } of docHubsFor('/formy/aosr')) {
      expect(links.some((link) => link.href === '/formy/aosr')).toBe(false);
    }
    expect(docHubsFor('/formy/aosr')).toHaveLength(1);
  });

  it('страница вне узлов блока не получает', () => {
    expect(docHubsFor('/kalkulyator/oboi')).toEqual([]);
  });
});
