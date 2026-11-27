import type { Post } from '@/types';
import { generatePosts } from '@/data/posts';

export interface Db {
  posts: Post[];
  nextPostId: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __foundDb: Db | undefined;
}

function initDb(): Db {
  return {
    posts: generatePosts(36),
    nextPostId: 37,
  };
}

export const db: Db = globalThis.__foundDb ?? (globalThis.__foundDb = initDb());

export function resetDb(): void {
  db.posts = generatePosts(36);
  db.nextPostId = 37;
}
