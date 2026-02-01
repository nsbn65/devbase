import { createClient } from 'microcms-js-sdk'

const serviceDomain = process.env.MICROCMS_SERVICE_DOMAIN
const apiKey = process.env.MICROCMS_API_KEY

if (!serviceDomain || !apiKey) {
  throw new Error('MICROCMS_SERVICE_DOMAIN and MICROCMS_API_KEY are required')
}

export const microcms = createClient({
  serviceDomain,
  apiKey,
})

export type MicroCMSListResponse<T> = {
  contents: T[]
  totalCount: number
  offset: number
  limit: number
}

export type MicroCMSCommon = {
  id: string
  createdAt: string
  updatedAt: string
  publishedAt?: string
  revisedAt?: string
}

export type MicroCMSImage = {
  url: string
  height?: number
  width?: number
}

export type Category = MicroCMSCommon & {
  name: string
  slug: string
}

export type Tag = MicroCMSCommon & {
  name: string
  slug: string
}

export type Post = MicroCMSCommon & {
  title: string
  slug: string
  content: string
  summary?: string
  eyecatch?: MicroCMSImage
  category?: Category
  tags?: Tag[]
  noindex?: boolean
}

export type Work = MicroCMSCommon & {
  title: string
  slug: string
  description?: string
  content?: string
  thumbnail?: MicroCMSImage
  tech?: string[]
  url?: string
  noindex?: boolean
}

type ListParams = {
  limit?: number
  offset?: number
  orders?: string
  filters?: string
  fields?: string
}

const endpoint = {
  posts: 'posts',
  categories: 'categories',
  tags: 'tags',
  works: 'works',
} as const

export async function getPosts(params: ListParams = {}) {
  return microcms.get<MicroCMSListResponse<Post>>({
    endpoint: endpoint.posts,
    queries: {
      limit: params.limit ?? 10,
      offset: params.offset ?? 0,
      orders: params.orders ?? '-publishedAt',
      filters: params.filters,
      fields:
        params.fields ??
        'id,title,slug,summary,eyecatch,category,tags,publishedAt,updatedAt,noindex',
    },
  })
}

export async function getPostBySlug(slug: string) {
  const res = await microcms.get<MicroCMSListResponse<Post>>({
    endpoint: endpoint.posts,
    queries: {
      limit: 1,
      filters: `slug[equals]${slug}`,
      fields:
        'id,title,slug,content,summary,eyecatch,category,tags,publishedAt,updatedAt,noindex',
    },
  })
  return res.contents[0] ?? null
}

export async function getCategories(params: ListParams = {}) {
  return microcms.get<MicroCMSListResponse<Category>>({
    endpoint: endpoint.categories,
    queries: {
      limit: params.limit ?? 100,
      offset: params.offset ?? 0,
      orders: params.orders ?? 'createdAt',
      filters: params.filters,
      fields: params.fields ?? 'id,name,slug',
    },
  })
}

export async function getTags(params: ListParams = {}) {
  return microcms.get<MicroCMSListResponse<Tag>>({
    endpoint: endpoint.tags,
    queries: {
      limit: params.limit ?? 200,
      offset: params.offset ?? 0,
      orders: params.orders ?? 'createdAt',
      filters: params.filters,
      fields: params.fields ?? 'id,name,slug',
    },
  })
}

export async function getWorks(params: ListParams = {}) {
  return microcms.get<MicroCMSListResponse<Work>>({
    endpoint: endpoint.works,
    queries: {
      limit: params.limit ?? 12,
      offset: params.offset ?? 0,
      orders: params.orders ?? '-publishedAt',
      filters: params.filters,
      fields:
        params.fields ??
        'id,title,slug,description,thumbnail,tech,url,publishedAt,updatedAt,noindex',
    },
  })
}

export async function getWorkBySlug(slug: string) {
  const res = await microcms.get<MicroCMSListResponse<Work>>({
    endpoint: endpoint.works,
    queries: {
      limit: 1,
      filters: `slug[equals]${slug}`,
      fields:
        'id,title,slug,description,content,thumbnail,tech,url,publishedAt,updatedAt,noindex',
    },
  })
  return res.contents[0] ?? null
}

export async function getLatestPosts(limit = 3) {
  return getPosts({
    limit,
    fields: 'id,title,slug,summary,eyecatch,category,publishedAt,noindex',
  })
}

export async function getLatestWorks(limit = 3) {
  return getWorks({
    limit,
    fields: 'id,title,slug,description,thumbnail,tech,publishedAt,noindex',
  })
}
