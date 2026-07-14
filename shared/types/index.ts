// ─── User & Auth ───────────────────────────────────────────────────────────

export interface User {
  id: string;
  phone: string;
  nickname: string;
  avatarUrl?: string;
  isAuthor: boolean;
  createdAt: string;
}

export interface AuthorProfile {
  id: string;
  userId: string;
  penName: string;
  bio?: string;
  totalFollowers: number;
  user?: User;
}

// ─── Works ─────────────────────────────────────────────────────────────────

export type WorkType = 'novel' | 'short';
export type WorkStatus = 'draft' | 'published' | 'completed';
export type Genre =
  | '都市'
  | '现实'
  | '历史'
  | '武侠'
  | '玄幻'
  | '悬疑'
  | '言情'
  | '科幻';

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
  author?: AuthorProfile;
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

// ─── API Payloads ───────────────────────────────────────────────────────────

export interface LoginPayload {
  phone: string;
  code: string;
}

export interface RegisterAuthorPayload {
  penName: string;
  bio?: string;
}

export interface PublishWorkPayload {
  title: string;
  description?: string;
  type: WorkType;
  genres: Genre[];
}

export interface ParsedChapter {
  order: number;
  title: string;
  content: string;
  wordCount: number;
}

export interface ParseUploadResponse {
  chapters: ParsedChapter[];
  totalWords: number;
  detectedType: WorkType;
}

// ─── API Response Wrappers ──────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface ApiError {
  statusCode: number;
  message: string;
  error?: string;
}
