import type { BlogPostMeta } from './blog-posts'

export type PostKind = 'tutorial' | 'comparison' | 'article'

/** Tutorial (tagged "tutorials"), comparison (tagged "comparisons" or an "x-vs-y" slug) or article. */
export function postKind(p: Pick<BlogPostMeta, 'filterTags' | 'slug'>): PostKind {
  if (p.filterTags.includes('tutorials')) return 'tutorial'
  if (p.filterTags.includes('comparisons') || /-vs-/.test(p.slug)) return 'comparison'
  return 'article'
}
