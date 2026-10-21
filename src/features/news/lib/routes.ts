import type { ArticleCategory } from "../model/types"

export const articleHref = (slug: string) => `/news/${slug}`
export const categoryHref = (category: ArticleCategory) => `/news/category/${category}`
