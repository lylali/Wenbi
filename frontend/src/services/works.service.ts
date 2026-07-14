import apiClient, { USE_DUMMY_DATA } from './api-client';
import {
  getDummyWorks,
  getDummyWork,
  getDummyChapters,
  getDummyChapter,
  DUMMY_WORKS,
} from '../data/dummy';
import { Work, Chapter, ParsedChapter, Genre, WorkType } from '../types';

// ─── Works ───────────────────────────────────────────────────────────────────

export async function fetchWorks(filters?: {
  type?: WorkType;
  genre?: Genre;
  page?: number;
}): Promise<{ data: Work[]; hasMore: boolean; total: number }> {
  if (USE_DUMMY_DATA) {
    const data = getDummyWorks(filters);
    return { data, total: data.length, hasMore: false };
  }
  return apiClient.get('/works', { params: filters });
}

export async function fetchWorkById(id: string): Promise<Work> {
  if (USE_DUMMY_DATA) {
    const work = getDummyWork(id);
    if (!work) throw new Error('作品不存在');
    return work;
  }
  return apiClient.get(`/works/${id}`);
}

// ─── Chapters ─────────────────────────────────────────────────────────────────

export async function fetchChapters(
  workId: string,
): Promise<Omit<Chapter, 'content'>[]> {
  if (USE_DUMMY_DATA) {
    return getDummyChapters(workId);
  }
  return apiClient.get(`/works/${workId}/chapters`);
}

export async function fetchChapter(workId: string, order: number) {
  if (USE_DUMMY_DATA) {
    const chapter = getDummyChapter(workId, order);
    if (!chapter) throw new Error('章节不存在');
    return chapter;
  }
  return apiClient.get(`/works/${workId}/chapters/${order}`);
}

// ─── Interactions ─────────────────────────────────────────────────────────────

export async function toggleLike(
  workId: string,
  liked: boolean,
): Promise<{ liked: boolean; likeCount: number }> {
  if (USE_DUMMY_DATA) {
    const work = DUMMY_WORKS.find((w) => w.id === workId);
    if (!work) throw new Error('作品不存在');
    work.isLiked = liked;
    work.likeCount += liked ? 1 : -1;
    return { liked, likeCount: work.likeCount };
  }
  if (liked) return apiClient.post(`/works/${workId}/like`);
  return apiClient.delete(`/works/${workId}/like`);
}

export async function toggleCollect(
  workId: string,
  collected: boolean,
): Promise<{ collected: boolean; collectCount: number }> {
  if (USE_DUMMY_DATA) {
    const work = DUMMY_WORKS.find((w) => w.id === workId);
    if (!work) throw new Error('作品不存在');
    work.isCollected = collected;
    work.collectCount += collected ? 1 : -1;
    return { collected, collectCount: work.collectCount };
  }
  if (collected) return apiClient.post(`/works/${workId}/collect`);
  return apiClient.delete(`/works/${workId}/collect`);
}

// ─── Publish ──────────────────────────────────────────────────────────────────

export async function parseUploadFile(file: {
  uri: string;
  name: string;
  type: string;
}): Promise<{ chapters: ParsedChapter[]; totalWords: number; detectedType: WorkType }> {
  if (USE_DUMMY_DATA) {
    // Return mock parsed chapters
    return {
      chapters: [
        { order: 1, title: '第一章　示例章节', content: '这是从上传文件解析出的示例内容。', wordCount: 20 },
      ],
      totalWords: 20,
      detectedType: 'short',
    };
  }

  const formData = new FormData();
  formData.append('file', { uri: file.uri, name: file.name, type: file.type } as any);
  return apiClient.post('/works/parse-upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
}

export async function publishWork(payload: {
  work: { title: string; description?: string; type: WorkType; genres: Genre[] };
  chapters: ParsedChapter[];
}): Promise<Work> {
  if (USE_DUMMY_DATA) {
    const newWork: Work = {
      id: `work-dummy-${Date.now()}`,
      authorId: 'author-1',
      title: payload.work.title,
      description: payload.work.description,
      type: payload.work.type,
      status: 'published',
      genres: payload.work.genres,
      viewCount: 0,
      likeCount: 0,
      collectCount: 0,
      chapterCount: payload.chapters.length,
      totalWords: payload.chapters.reduce((s, c) => s + c.wordCount, 0),
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    DUMMY_WORKS.push(newWork);
    return newWork;
  }
  return apiClient.post('/works', payload);
}
