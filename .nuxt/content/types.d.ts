import type { PageCollectionItemBase, DataCollectionItemBase } from '@nuxt/content'

declare module '@nuxt/content' {
   interface BlogCollectionItem extends PageCollectionItemBase {
    date: string
    updatedAt?: string
    author: string
    cover?: string
    tags: string[]
  }
  

  interface PageCollections {
    blog: BlogCollectionItem
  }

  interface Collections {
    blog: BlogCollectionItem
  }
}
