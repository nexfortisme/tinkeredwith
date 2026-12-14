import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getChangelog, postUrl } from '../lib/versions';
import { site } from '../site.config';

export async function GET(context: APIContext) {
  const log = await getChangelog();
  return rss({
    title: site.domain,
    description: site.description,
    site: context.site ?? site.url,
    items: log.events.map((e) => {
      const base = { link: postUrl(e.post), pubDate: e.date };
      if (e.type === 'correction') {
        return {
          ...base,
          link: `${postUrl(e.post)}#v${e.version}`,
          title: `v${e.version}: ${e.summary ?? `Updated "${e.post.data.title}"`}`,
          description: e.note,
          categories: ['patch'],
        };
      }
      return {
        ...base,
        title: `v${e.version}: ${e.post.data.title}`,
        description: e.post.data.summary,
        categories: e.type === 'find' ? ['patch', ...e.post.data.tags] : e.post.data.tags,
      };
    }),
  });
}
