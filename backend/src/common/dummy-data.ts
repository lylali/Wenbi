import { User, AuthorProfile, Work, Chapter } from '../../../shared/types';

// ─── Users ─────────────────────────────────────────────────────────────────

export const DUMMY_USERS: User[] = [
  {
    id: 'user-1',
    phone: '13800000001',
    nickname: '云间客',
    avatarUrl: undefined,
    isAuthor: true,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-2',
    phone: '13800000002',
    nickname: '沈以南',
    avatarUrl: undefined,
    isAuthor: true,
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'user-3',
    phone: '13800000003',
    nickname: '普通读者',
    avatarUrl: undefined,
    isAuthor: false,
    createdAt: '2024-02-01T00:00:00Z',
  },
];

// ─── Author Profiles ────────────────────────────────────────────────────────

export const DUMMY_AUTHORS: AuthorProfile[] = [
  {
    id: 'author-1',
    userId: 'user-1',
    penName: '云间客',
    bio: '擅长历史武侠，喜欢在故纸堆里找故事。',
    totalFollowers: 12400,
    user: DUMMY_USERS[0],
  },
  {
    id: 'author-2',
    userId: 'user-2',
    penName: '沈以南',
    bio: '写都市现实，记录平凡人的不平凡时刻。',
    totalFollowers: 8300,
    user: DUMMY_USERS[1],
  },
];

// ─── Works ─────────────────────────────────────────────────────────────────

export const DUMMY_WORKS: Work[] = [
  {
    id: 'work-1',
    authorId: 'author-1',
    title: '长安十二时辰外传',
    description:
      '盛唐气象下，一段被历史遗忘的江湖恩怨。从长安到西域，从庙堂到江湖，少年的成长与抉择。',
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
    description:
      '她从小渔村走出，在大城市追逐梦想，却发现家乡才是她最后的归处。',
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

// ─── Chapters ───────────────────────────────────────────────────────────────

export const DUMMY_CHAPTERS: Chapter[] = [
  {
    id: 'ch-1-1',
    workId: 'work-1',
    order: 1,
    title: '第一章　金吾不禁夜',
    content: `上元节的长安，比任何时候都要热闹。

朱雀大街上，花灯绵延数里，人声鼎沸，摩肩接踵。少年李檀背着行囊，从人群里挤出来，站在街边的石墩上，望着这座天下最繁华的城市，心里说不清是敬畏还是茫然。

"找到地方住了吗？"身旁一个声音问道。

他回过头，是个约莫三十岁的男人，圆脸，笑眼，穿着一件洗得发白的粗布直裰，看起来和这满街的绸缎格格不入。

"还没。"李檀老实回答。

那男人点点头，从袖子里摸出一张纸条："去这个地址，说是我介绍的，一天二十文，管饭。"

李檀接过纸条，上面写着：靖安坊，王二麻子客栈。

他抬起头想道谢，那男人已经转身消失在人群里了。

李檀握着纸条，忽然觉得这座城没那么陌生了。

长安的夜，是留不住人的。可这一刻，他站在花灯的光晕里，觉得也许可以试试。`,
    wordCount: 3200,
    isFree: true,
    createdAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'ch-1-2',
    workId: 'work-1',
    order: 2,
    title: '第二章　长安月如霜',
    content: `靖安坊的夜比朱雀大街静多了。

李檀找到王二麻子客栈的时候，月亮已经升到了最高处，把坊间的青石板照得发白。

客栈掌柜是个四十多岁的圆脸女人，看见他手里的纸条，眼神变了变，没说话，只是领他去了后院最角落的一间房。

"七天付一次。"她说，"早饭自己想办法，晚饭卯时准时开。迟了没有。"

李檀应了。

房间不大，一张床，一张桌，一个油灯架子。墙角有个用来放杂物的木箱，空的。

他把行囊放在箱子里，在床边坐下来，听着窗外街上逐渐散去的人声。

从蜀地到长安，走了二十三天。他摸了摸怀里剩下的碎银子，估了估，撑不过一个月。

所以，必须找到事情做。

他想起那个给他纸条的男人，想起他消失在人群里的背影，不高，不壮，走路有些外八。

长安这么大，也许再也遇不上了。

也许，会的。

李檀不是个悲观的人，这是他在蜀地山里长大留给他唯一的好处。`,
    wordCount: 2800,
    isFree: true,
    createdAt: '2024-02-03T00:00:00Z',
  },
  {
    id: 'ch-1-3',
    workId: 'work-1',
    order: 3,
    title: '第三章　客从何处来',
    content: `李檀在长安找到的第一份工，是给一个染坊搬布匹。

活很重，从辰时干到申时，一天三十文，比客栈掌柜说的多十文。他第一天干完，两条手臂都不是自己的了，坐在染坊门口的台阶上，看着路上来来去去的人发呆。

"又是你。"

他抬起头。

是那个男人。

依然是那件洗得发白的直裰，手里多了一串铜钱，正在掂量着什么。

"你住进去了？"男人问。

"住进去了。"

"王家娘子有没有给你那间墙角漏风的屋子？"

李檀愣了一下："你去过？"

那男人笑了，一副"我就知道"的表情："换一间，跟她说第五间，不然过了三月，风一来，你会很惨。"

"你是哪里人？"李檀问。

男人把铜钱收进袖子："长安人。"

"在长安做什么？"

"到处晃。"他看了李檀一眼，"你呢，蜀地来的？听口音。"

"嗯。"

"来做什么？"

李檀想了想："找人。"

那男人没再追问，只是点了点头，转身要走。

"你叫什么？"李檀叫住他。

那男人顿了一下，回过头，笑了笑："张小敬。"`,
    wordCount: 3500,
    isFree: true,
    createdAt: '2024-02-06T00:00:00Z',
  },
  {
    id: 'ch-2-1',
    workId: 'work-2',
    order: 1,
    title: '夜归人',
    content: `我开出租车，夜班，一开就是七年了。

不是没想过换。七年前刚开始的时候想过，三年前换了半年白班，又换回来了。白天太吵，乘客太急，说话太多。夜里不一样，上了车都想睡，或者发呆，偶尔说话，也说那种没头没尾的话。

我喜欢没头没尾的话。

今晚第一个客人是个女的，上车的时候哭着，下车的时候也哭着，我一句话没说，她也没要求我说什么。就这样开了二十分钟，在一个小区门口停下来，她付了钱，下车，走进去，背影看起来比进来的时候稳一点。

也许是因为哭完了。

也许是因为坐了二十分钟，在一个向前走的车里，感觉也跟着向前走了一点。

我不知道，我只是开车。

第二个是个男的，五十来岁，西装，打着领带，领带歪了，他不知道或者知道了也不想管。上车就报了个地址，然后看着窗外，一路没说话。

快到的时候，他突然问："你开车几年了？"

"七年。"

他嗯了一声，像是在想什么，没再说话。

到了地方，他下车，站在路边找了一会儿钥匙，找到了，没有马上进去，站在那里看了会儿天。

我等了一下，他没动，我就开走了。

后来我一直想，他在看什么。`,
    wordCount: 12000,
    isFree: true,
    createdAt: '2024-03-15T00:00:00Z',
  },
];

// ─── Helper lookup functions ────────────────────────────────────────────────

export function findUserByPhone(phone: string): User | undefined {
  return DUMMY_USERS.find((u) => u.phone === phone);
}

export function findWorkById(id: string): Work | undefined {
  return DUMMY_WORKS.find((w) => w.id === id);
}

export function findChaptersByWorkId(workId: string): Chapter[] {
  return DUMMY_CHAPTERS.filter((c) => c.workId === workId).sort(
    (a, b) => a.order - b.order,
  );
}

export function findChapterByWorkAndOrder(
  workId: string,
  order: number,
): Chapter | undefined {
  return DUMMY_CHAPTERS.find(
    (c) => c.workId === workId && c.order === order,
  );
}

export function findAuthorById(id: string): AuthorProfile | undefined {
  return DUMMY_AUTHORS.find((a) => a.id === id);
}

export function getPublishedWorks(): Work[] {
  return DUMMY_WORKS.filter((w) => w.status === 'published');
}

export function getWorksByAuthor(authorId: string): Work[] {
  return DUMMY_WORKS.filter((w) => w.authorId === authorId);
}
