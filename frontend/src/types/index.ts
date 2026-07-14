export type WorkType = 'novel' | 'short';
export type WorkStatus = 'draft' | 'published' | 'completed';
export type Genre = '都市' | '现实' | '历史' | '武侠' | '玄幻' | '悬疑' | '言情' | '科幻';

export interface Author {
  id: string;
  penName: string;
  bio?: string;
  totalFollowers: number;
}

export interface Work {
  id: string;
  authorId: string;
  title: string;
  description?: string;
  coverUrl?: string;
  type: WorkType;
  status: WorkStatus;
  genres: Genre[];
  viewCount: number;
  likeCount: number;
  collectCount: number;
  chapterCount: number;
  totalWords: number;
  publishedAt?: string;
  updatedAt: string;
  author?: Author;
  isLiked?: boolean;
  isCollected?: boolean;
}

export interface Chapter {
  id: string;
  workId: string;
  order: number;
  title: string;
  content: string;
  wordCount: number;
  isFree: boolean;
  createdAt: string;
}

export interface ChapterWithNav extends Chapter {
  prevOrder: number | null;
  nextOrder: number | null;
}

export interface User {
  id: string;
  phone: string;
  nickname: string;
  avatarUrl?: string;
  isAuthor: boolean;
}

export interface ParsedChapter {
  order: number;
  title: string;
  content: string;
  wordCount: number;
}
