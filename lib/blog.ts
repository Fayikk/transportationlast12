import fs from "fs";
import path from "path";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

const filePath = path.join(process.cwd(), "data", "posts.json");

function readPosts(): BlogPost[] {
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

function writePosts(posts: BlogPost[]) {
  fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));
}

export function getAllPosts(): BlogPost[] {
  return readPosts().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getPublishedPosts(): BlogPost[] {
  return getAllPosts().filter((p) => p.published);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return readPosts().find((p) => p.slug === slug);
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function createPost(input: {
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  published: boolean;
}): BlogPost {
  const posts = readPosts();
  const baseSlug = slugify(input.title);
  let slug = baseSlug;
  let counter = 1;
  while (posts.some((p) => p.slug === slug)) {
    slug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const now = new Date().toISOString();
  const newPost: BlogPost = {
    id: Date.now().toString(),
    slug,
    title: input.title,
    excerpt: input.excerpt,
    content: input.content,
    coverImage: input.coverImage,
    published: input.published,
    createdAt: now,
    updatedAt: now,
  };

  posts.unshift(newPost);
  writePosts(posts);
  return newPost;
}

export function updatePost(
  id: string,
  input: {
    title: string;
    excerpt: string;
    content: string;
    coverImage?: string;
    published: boolean;
  }
): BlogPost | null {
  const posts = readPosts();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const existing = posts[idx];
  let slug = existing.slug;
  if (slugify(input.title) !== slugify(existing.title)) {
    const baseSlug = slugify(input.title);
    slug = baseSlug;
    let counter = 1;
    while (posts.some((p) => p.slug === slug && p.id !== id)) {
      slug = `${baseSlug}-${counter}`;
      counter += 1;
    }
  }

  posts[idx] = {
    ...existing,
    title: input.title,
    slug,
    excerpt: input.excerpt,
    content: input.content,
    coverImage: input.coverImage,
    published: input.published,
    updatedAt: new Date().toISOString(),
  };

  writePosts(posts);
  return posts[idx];
}

export function deletePost(id: string): void {
  const posts = readPosts().filter((p) => p.id !== id);
  writePosts(posts);
}

export function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
