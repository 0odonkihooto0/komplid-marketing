import { toIndex } from '@/lib/home/shelf-search';
import { getAllNormativDocs } from '@/lib/normativ-data';

/**
 * Список всех сводов правил для поиска на полке главной: [адрес, обозначение, название].
 *
 * Статический, в отличие от остальных роутов /api: реестр корпуса читается при сборке,
 * как на хабе /normativ и в sitemap. Отдельным файлом, а не в HTML главной — чтобы
 * за список платил только тот, кто открыл поиск (src/lib/home/shelf-search.ts).
 */
export const dynamic = 'force-static';

export async function GET(): Promise<Response> {
  const docs = await getAllNormativDocs();
  return Response.json(toIndex(docs));
}
