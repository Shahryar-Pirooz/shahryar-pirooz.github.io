export interface BlogPost {
  path: string;
  title: string;
  description: string;
  date: Date;
  updatedAt?: Date;
  author: string;
  cover?: string;
  tags: string[];
}

export interface BlogPostCard {
  title: string;
  description: string;
  date: Date;
  author: string;
  cover?: string;
  tags: string[];
  to: string;
}

export interface BlogListingState {
  posts: BlogPost[];
  query: string;
  debouncedQuery: string;
  currentPage: number;
  pageSize: number;
  filtered: BlogPost[];
  totalItems: number;
  totalPages: number;
  visible: BlogPost[];
  hasResults: boolean;
  hasPosts: boolean;
}
