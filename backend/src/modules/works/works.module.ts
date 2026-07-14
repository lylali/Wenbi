import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  NotFoundException,
  BadRequestException,
  Module,
  Injectable,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { IsString, IsEnum, IsArray, IsOptional } from 'class-validator';
import { extname } from 'path';
import * as mammoth from 'mammoth';
import { AppConfigService } from '../../config/app-config.service';
import { PrismaService } from '../../common/prisma.service';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import {
  DUMMY_WORKS,
  DUMMY_CHAPTERS,
  findWorkById,
  findChaptersByWorkId,
  findChapterByWorkAndOrder,
  getPublishedWorks,
} from '../../common/dummy-data';
import { Genre, WorkType, ParsedChapter } from '../../../../shared/types';

// ─── DTOs ────────────────────────────────────────────────────────────────────

class CreateWorkDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(['novel', 'short'])
  type: WorkType;

  @IsArray()
  genres: Genre[];
}

class WorkQueryDto {
  @IsOptional()
  page?: number;

  @IsOptional()
  pageSize?: number;

  @IsOptional()
  type?: WorkType;

  @IsOptional()
  genre?: Genre;

  @IsOptional()
  authorId?: string;
}

// ─── Upload Parser ────────────────────────────────────────────────────────────

function countWords(text: string): number {
  // For Chinese text: count characters (excluding whitespace/punctuation)
  return text.replace(/[\s\p{P}]/gu, '').length;
}

function splitMarkdownIntoChapters(content: string): ParsedChapter[] {
  const lines = content.split('\n');
  const chapters: ParsedChapter[] = [];
  let currentTitle = '';
  let currentLines: string[] = [];
  let order = 1;

  for (const line of lines) {
    if (line.startsWith('## ')) {
      if (currentTitle) {
        const text = currentLines.join('\n').trim();
        chapters.push({
          order: order++,
          title: currentTitle,
          content: text,
          wordCount: countWords(text),
        });
      }
      currentTitle = line.replace('## ', '').trim();
      currentLines = [];
    } else {
      currentLines.push(line);
    }
  }

  // Last chapter
  if (currentTitle) {
    const text = currentLines.join('\n').trim();
    chapters.push({
      order: order++,
      title: currentTitle,
      content: text,
      wordCount: countWords(text),
    });
  }

  // No headings = single chapter
  if (chapters.length === 0) {
    const text = content.trim();
    chapters.push({
      order: 1,
      title: '正文',
      content: text,
      wordCount: countWords(text),
    });
  }

  return chapters;
}

async function parseDocx(buffer: Buffer): Promise<ParsedChapter[]> {
  const result = await mammoth.extractRawText({ buffer });
  const text = result.value;

  // Split by chapter headings (第X章 pattern)
  const chapterPattern = /^第[一二三四五六七八九十百\d]+章[　\s]/m;
  const parts = text.split(chapterPattern);

  if (parts.length <= 1) {
    // No chapter headings found, treat as single chapter or split by markdown-style ##
    return splitMarkdownIntoChapters(text);
  }

  const headings = [...text.matchAll(/^(第[一二三四五六七八九十百\d]+章[^\n]*)/gm)].map(
    (m) => m[1],
  );

  return parts.slice(1).map((content, i) => {
    const text = content.trim();
    return {
      order: i + 1,
      title: headings[i] || `第${i + 1}章`,
      content: text,
      wordCount: countWords(text),
    };
  });
}

// ─── Service ─────────────────────────────────────────────────────────────────

@Injectable()
class WorksService {
  constructor(
    private prisma: PrismaService,
    private appConfig: AppConfigService,
  ) {}

  async getPublishedWorks(query: WorkQueryDto) {
    if (this.appConfig.isDummy) {
      let works = getPublishedWorks();
      if (query.type) works = works.filter((w) => w.type === query.type);
      if (query.genre) {
        const genre = query.genre;
        works = works.filter((w) => w.genres.includes(genre));
      }
      if (query.authorId) works = works.filter((w) => w.authorId === query.authorId);
      const page = query.page ?? 1;
      const pageSize = query.pageSize ?? 20;
      const start = (page - 1) * pageSize;
      const paged = works.slice(start, start + pageSize);
      return { data: paged, total: works.length, page, pageSize, hasMore: start + pageSize < works.length };
    }

    const where: any = { status: 'published' };
    if (query.type) where.type = query.type;
    if (query.genre) where.genres = { has: query.genre };
    if (query.authorId) where.authorId = query.authorId;

    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
    const [works, total] = await Promise.all([
      this.prisma.work.findMany({
        where,
        include: { author: { include: { user: true } } },
        orderBy: { publishedAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      this.prisma.work.count({ where }),
    ]);
    return { data: works, total, page, pageSize, hasMore: (page - 1) * pageSize + works.length < total };
  }

  async getWorkById(id: string, userId?: string) {
    if (this.appConfig.isDummy) {
      const work = findWorkById(id);
      if (!work) throw new NotFoundException('作品不存在');
      return work;
    }

    const work = await this.prisma.work.findUnique({
      where: { id },
      include: { author: { include: { user: true } } },
    });
    if (!work) throw new NotFoundException('作品不存在');

    let isLiked = false;
    let isCollected = false;
    if (userId) {
      const [like, collect] = await Promise.all([
        this.prisma.userLike.findUnique({ where: { userId_workId: { userId, workId: id } } }),
        this.prisma.userCollect.findUnique({ where: { userId_workId: { userId, workId: id } } }),
      ]);
      isLiked = !!like;
      isCollected = !!collect;
    }

    return { ...work, isLiked, isCollected };
  }

  async getChapters(workId: string) {
    if (this.appConfig.isDummy) {
      const chapters = findChaptersByWorkId(workId);
      return chapters.map(({ content: _, ...rest }) => rest); // strip content from list
    }

    const work = await this.prisma.work.findUnique({ where: { id: workId } });
    if (!work) throw new NotFoundException('作品不存在');

    return this.prisma.chapter.findMany({
      where: { workId },
      select: { id: true, order: true, title: true, wordCount: true, isFree: true, createdAt: true },
      orderBy: { order: 'asc' },
    });
  }

  async getChapterContent(workId: string, order: number) {
    if (this.appConfig.isDummy) {
      const chapter = findChapterByWorkAndOrder(workId, order);
      if (!chapter) throw new NotFoundException('章节不存在');

      // Get prev/next
      const all = findChaptersByWorkId(workId);
      const idx = all.findIndex((c) => c.order === order);
      return {
        ...chapter,
        prevOrder: idx > 0 ? all[idx - 1].order : null,
        nextOrder: idx < all.length - 1 ? all[idx + 1].order : null,
      };
    }

    const chapter = await this.prisma.chapter.findUnique({
      where: { workId_order: { workId, order } },
    });
    if (!chapter) throw new NotFoundException('章节不存在');

    const [prev, next] = await Promise.all([
      this.prisma.chapter.findUnique({ where: { workId_order: { workId, order: order - 1 } }, select: { order: true } }),
      this.prisma.chapter.findUnique({ where: { workId_order: { workId, order: order + 1 } }, select: { order: true } }),
    ]);

    return { ...chapter, prevOrder: prev?.order ?? null, nextOrder: next?.order ?? null };
  }

  async parseUpload(file: Express.Multer.File): Promise<{ chapters: ParsedChapter[]; totalWords: number; detectedType: WorkType }> {
    const ext = extname(file.originalname).toLowerCase();
    let chapters: ParsedChapter[];

    if (ext === '.docx' || ext === '.doc') {
      chapters = await parseDocx(file.buffer);
    } else if (ext === '.md' || ext === '.txt') {
      const text = file.buffer.toString('utf-8');
      chapters = splitMarkdownIntoChapters(text);
    } else {
      throw new BadRequestException('仅支持 .docx、.md、.txt 格式');
    }

    if (chapters.length === 0) throw new BadRequestException('文件内容为空');

    const totalWords = chapters.reduce((sum, c) => sum + c.wordCount, 0);
    const detectedType: WorkType = chapters.length > 1 ? 'novel' : 'short';

    return { chapters, totalWords, detectedType };
  }

  async createWork(authorId: string, dto: CreateWorkDto, chapters: ParsedChapter[]) {
    if (this.appConfig.isDummy) {
      // Dummy: just return a mock response
      const newWork = {
        id: `work-dummy-${Date.now()}`,
        authorId,
        ...dto,
        status: 'published' as const,
        viewCount: 0,
        likeCount: 0,
        collectCount: 0,
        chapterCount: chapters.length,
        totalWords: chapters.reduce((s, c) => s + c.wordCount, 0),
        publishedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      DUMMY_WORKS.push(newWork as any);
      return newWork;
    }

    const totalWords = chapters.reduce((s, c) => s + c.wordCount, 0);
    return this.prisma.work.create({
      data: {
        authorId,
        title: dto.title,
        description: dto.description,
        type: dto.type,
        genres: dto.genres,
        status: 'published',
        chapterCount: chapters.length,
        totalWords,
        publishedAt: new Date(),
        chapters: {
          create: chapters.map((c) => ({
            order: c.order,
            title: c.title,
            content: c.content,
            wordCount: c.wordCount,
            isFree: true,
          })),
        },
      },
      include: { author: { include: { user: true } } },
    });
  }

  async recordView(workId: string, userId: string) {
    if (this.appConfig.isDummy) return;
    // In production, use Redis with TTL to prevent duplicate views
    await this.prisma.work.update({
      where: { id: workId },
      data: { viewCount: { increment: 1 } },
    });
  }
}

// ─── Controller ──────────────────────────────────────────────────────────────

@Controller('works')
class WorksController {
  constructor(private worksService: WorksService) {}

  @Public()
  @Get()
  getWorks(@Query() query: WorkQueryDto) {
    return this.worksService.getPublishedWorks(query);
  }

  @Public()
  @Get(':id')
  getWork(@Param('id') id: string, @CurrentUser() user?: JwtPayload) {
    return this.worksService.getWorkById(id, user?.sub);
  }

  @Public()
  @Get(':id/chapters')
  getChapters(@Param('id') id: string) {
    return this.worksService.getChapters(id);
  }

  @Public()
  @Get(':id/chapters/:order')
  getChapter(
    @Param('id') id: string,
    @Param('order', ParseIntPipe) order: number,
    @CurrentUser() user?: JwtPayload,
  ) {
    if (user) this.worksService.recordView(id, user.sub);
    return this.worksService.getChapterContent(id, order);
  }

  @Post('parse-upload')
  @UseInterceptors(FileInterceptor('file', { storage: memoryStorage() }))
  parseUpload(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('请上传文件');
    return this.worksService.parseUpload(file);
  }

  @Post()
  createWork(
    @Body() body: { work: CreateWorkDto; chapters: ParsedChapter[] },
    @CurrentUser() user: JwtPayload,
  ) {
    return this.worksService.createWork(user.sub, body.work, body.chapters);
  }
}

// ─── Module ──────────────────────────────────────────────────────────────────

@Module({
  controllers: [WorksController],
  providers: [WorksService, PrismaService, AppConfigService],
  exports: [WorksService],
})
export class WorksModule {}
