import type { ZhCategoryId } from '@/data/articles'

const KEY = 'kt:zh-last-article'

type LastMap = Partial<Record<ZhCategoryId, string>>

function read(): LastMap {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
    return raw && typeof raw === 'object' ? raw : {}
  } catch {
    return {}
  }
}

/** 记住这个分类最近打开的一篇。 */
export function rememberZhArticle(category: ZhCategoryId, id: string) {
  const map = read()
  if (map[category] === id) return
  map[category] = id
  localStorage.setItem(KEY, JSON.stringify(map))
}

/** 这个分类上次打开的文章 id；没有或已失效时返回空。 */
export function lastZhArticleId(category: ZhCategoryId) {
  const id = read()[category]
  return typeof id === 'string' ? id : undefined
}
