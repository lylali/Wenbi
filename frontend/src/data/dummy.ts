import { Work, Author, Chapter } from '../types';

export const DUMMY_AUTHORS: Author[] = [
  {
    id: 'author-1',
    penName: '云间客',
    bio: '擅长历史武侠，喜欢在故纸堆里找故事。',
    totalFollowers: 12400,
  },
  {
    id: 'author-2',
    penName: '沈以南',
    bio: '写都市现实，记录平凡人的不平凡时刻。',
    totalFollowers: 8300,
  },
];

export const DUMMY_WORKS: Work[] = [
  {
    id: 'work-1',
    authorId: 'author-1',
    title: '长安十二时辰外传',
    description: '盛唐气象下，一段被历史遗忘的江湖恩怨。从长安到西域，从庙堂到江湖，少年的成长与抉择。',
    type: 'novel',
    status: 'published',
    genres: ['历史', '武侠'],
    viewCount: 83000,
    likeCount: 21000,
    collectCount: 9400,
    chapterCount: 42,
    totalWords: 142000,
    publishedAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-06-01T00:00:00Z',
    author: DUMMY_AUTHORS[0],
    isLiked: false,
    isCollected: false,
  },
  {
    id: 'work-2',
    authorId: 'author-2',
    title: '夜归人',
    description: '城市边缘，一个深夜出租车司机的漂流记。',
    type: 'short',
    status: 'published',
    genres: ['都市', '现实'],
    viewCount: 24000,
    likeCount: 6800,
    collectCount: 3200,
    chapterCount: 1,
    totalWords: 12000,
    publishedAt: '2024-03-15T00:00:00Z',
    updatedAt: '2024-03-15T00:00:00Z',
    author: DUMMY_AUTHORS[1],
    isLiked: false,
    isCollected: false,
  },
  {
    id: 'work-3',
    authorId: 'author-2',
    title: '南方有海',
    description: '她从小渔村走出，在大城市追逐梦想，却发现家乡才是她最后的归处。',
    type: 'novel',
    status: 'published',
    genres: ['都市', '现实'],
    viewCount: 45000,
    likeCount: 11000,
    collectCount: 6200,
    chapterCount: 18,
    totalWords: 67000,
    publishedAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-05-20T00:00:00Z',
    author: DUMMY_AUTHORS[1],
    isLiked: true,
    isCollected: false,
  },
  {
    id: 'work-4',
    authorId: 'author-1',
    title: '烟火人间',
    description: '市井之中，藏着人间最真实的悲喜。',
    type: 'short',
    status: 'published',
    genres: ['都市', '现实'],
    viewCount: 18000,
    likeCount: 4200,
    collectCount: 1900,
    chapterCount: 1,
    totalWords: 8400,
    publishedAt: '2024-04-10T00:00:00Z',
    updatedAt: '2024-04-10T00:00:00Z',
    author: DUMMY_AUTHORS[0],
    isLiked: false,
    isCollected: false,
  },
  {
    id: 'work-5',
    authorId: 'author-1',
    title: '山居记',
    description: '辞职之后，他回到那个山上的小屋，重新学习如何生活。',
    type: 'short',
    status: 'published',
    genres: ['现实'],
    viewCount: 31000,
    likeCount: 9500,
    collectCount: 4700,
    chapterCount: 1,
    totalWords: 21000,
    publishedAt: '2024-05-01T00:00:00Z',
    updatedAt: '2024-05-01T00:00:00Z',
    author: DUMMY_AUTHORS[0],
    isLiked: false,
    isCollected: true,
  },
];

export const DUMMY_CHAPTERS: Record<string, Chapter[]> = {
  'work-1': [
    {
      id: 'ch-1-1',
      workId: 'work-1',
      order: 1,
      title: '第一章　金吾不禁夜',
      content: `上元节的长安，比任何时候都要热闹。\n\n朱雀大街上，花灯绵延数里，人声鼎沸，摩肩接踵。少年李檀背着行囊，从人群里挤出来，站在街边的石墩上，望着这座天下最繁华的城市，心里说不清是敬畏还是茫然。\n\n"找到地方住了吗？"身旁一个声音问道。\n\n他回过头，是个约莫三十岁的男人，圆脸，笑眼，穿着一件洗得发白的粗布直裰，看起来和这满街的绸缎格格不入。\n\n"还没。"李檀老实回答。\n\n那男人点点头，从袖子里摸出一张纸条："去这个地址，说是我介绍的，一天二十文，管饭。"\n\n李檀接过纸条，上面写着：靖安坊，王二麻子客栈。\n\n他抬起头想道谢，那男人已经转身消失在人群里了。\n\n李檀握着纸条，忽然觉得这座城没那么陌生了。`,
      wordCount: 3200,
      isFree: true,
      createdAt: '2024-02-01T00:00:00Z',
    },
    {
      id: 'ch-1-2',
      workId: 'work-1',
      order: 2,
      title: '第二章　长安月如霜',
      content: `靖安坊的夜比朱雀大街静多了。\n\n李檀找到王二麻子客栈的时候，月亮已经升到了最高处，把坊间的青石板照得发白。\n\n客栈掌柜是个四十多岁的圆脸女人，看见他手里的纸条，眼神变了变，没说话，只是领他去了后院最角落的一间房。\n\n"七天付一次。"她说，"早饭自己想办法，晚饭卯时准时开。迟了没有。"\n\nLi Tan应了。`,
      wordCount: 2800,
      isFree: true,
      createdAt: '2024-02-03T00:00:00Z',
    },
    {
      id: 'ch-1-3',
      workId: 'work-1',
      order: 3,
      title: '第三章　客从何处来',
      content: `李檀在长安找到的第一份工，是给一个染坊搬布匹。\n\n活很重，从辰时干到申时，一天三十文。他第一天干完，两条手臂都不是自己的了，坐在染坊门口的台阶上，看着路上来来去去的人发呆。\n\n"又是你。"\n\n他抬起头。是那个男人。依然是那件洗得发白的直裰。\n\n"你叫什么？"李檀叫住他。\n\n那男人顿了一下，回过头，笑了笑："张小敬。"`,
      wordCount: 3500,
      isFree: true,
      createdAt: '2024-02-06T00:00:00Z',
    },
  ],
  'work-2': [
    {
      id: 'ch-2-1',
      workId: 'work-2',
      order: 1,
      title: '夜归人',
      content: `我开出租车，夜班，一开就是七年了。\n\n不是没想过换。七年前刚开始的时候想过，三年前换了半年白班，又换回来了。白天太吵，乘客太急，说话太多。夜里不一样，上了车都想睡，或者发呆，偶尔说话，也说那种没头没尾的话。\n\n我喜欢没头没尾的话。\n\n今晚第一个客人是个女的，上车的时候哭着，下车的时候也哭着，我一句话没说，她也没要求我说什么。就这样开了二十分钟，在一个小区门口停下来，她付了钱，下车，走进去，背影看起来比进来的时候稳一点。\n\n也许是因为哭完了。也许是因为坐了二十分钟，在一个向前走的车里，感觉也跟着向前走了一点。`,
      wordCount: 12000,
      isFree: true,
      createdAt: '2024-03-15T00:00:00Z',
    },
  ],
};

// ─── Dummy service helpers ────────────────────────────────────────────────────

export function getDummyWorks(filters?: {
  type?: string;
  genre?: string;
}): Work[] {
  let works = DUMMY_WORKS.filter((w) => w.status === 'published');
  if (filters?.type) works = works.filter((w) => w.type === filters.type);
  if (filters?.genre) works = works.filter((w) => w.genres.includes(filters.genre as any));
  return works;
}

export function getDummyWork(id: string): Work | undefined {
  return DUMMY_WORKS.find((w) => w.id === id);
}

export function getDummyChapters(workId: string): Omit<Chapter, 'content'>[] {
  return (DUMMY_CHAPTERS[workId] ?? []).map(({ content: _, ...rest }) => rest);
}

export function getDummyChapter(workId: string, order: number) {
  const chapters = DUMMY_CHAPTERS[workId] ?? [];
  const idx = chapters.findIndex((c) => c.order === order);
  const chapter = chapters[idx];
  if (!chapter) return undefined;
  return {
    ...chapter,
    prevOrder: idx > 0 ? chapters[idx - 1].order : null,
    nextOrder: idx < chapters.length - 1 ? chapters[idx + 1].order : null,
  };
}
