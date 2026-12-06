import type { BlogPost, BlogPostCard } from "~/types/blog";

export function toBlogCard(post: BlogPost): BlogPostCard {
  return {
    title: post.title,
    description: post.description,
    date: post.date,
    author: post.author,
    cover: post.cover,
    tags: post.tags,
    to: post.path,
  };
}
