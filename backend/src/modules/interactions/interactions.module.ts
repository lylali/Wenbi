import {
  Controller,
  Post,
  Delete,
  Param,
  HttpCode,
  HttpStatus,
  Module,
  Injectable,
} from '@nestjs/common';
import { AppConfigService } from '../../config/app-config.service';
import { PrismaService } from '../../common/prisma.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { DUMMY_WORKS, findWorkById } from '../../common/dummy-data';

// ─── Service ─────────────────────────────────────────────────────────────────

@Injectable()
class InteractionsService {
  // In-memory store for dummy mode
  private dummyLikes = new Set<string>();
  private dummyCollects = new Set<string>();

  constructor(
    private prisma: PrismaService,
    private appConfig: AppConfigService,
  ) {}

  private likeKey(userId: string, workId: string) {
    return `${userId}:${workId}`;
  }

  async toggleLike(userId: string, workId: string, add: boolean) {
    if (this.appConfig.isDummy) {
      const work = findWorkById(workId);
      if (!work) return { liked: false };
      const key = this.likeKey(userId, workId);
      if (add) {
        if (!this.dummyLikes.has(key)) {
          this.dummyLikes.add(key);
          work.likeCount += 1;
          work.isLiked = true;
        }
      } else {
        if (this.dummyLikes.has(key)) {
          this.dummyLikes.delete(key);
          work.likeCount = Math.max(0, work.likeCount - 1);
          work.isLiked = false;
        }
      }
      return { liked: add, likeCount: work.likeCount };
    }

    if (add) {
      await this.prisma.userLike.upsert({
        where: { userId_workId: { userId, workId } },
        create: { userId, workId },
        update: {},
      });
      await this.prisma.work.update({
        where: { id: workId },
        data: { likeCount: { increment: 1 } },
      });
    } else {
      await this.prisma.userLike.deleteMany({ where: { userId, workId } });
      await this.prisma.work.update({
        where: { id: workId },
        data: { likeCount: { decrement: 1 } },
      });
    }

    const work = await this.prisma.work.findUnique({
      where: { id: workId },
      select: { likeCount: true },
    });
    return { liked: add, likeCount: work?.likeCount ?? 0 };
  }

  async toggleCollect(userId: string, workId: string, add: boolean) {
    if (this.appConfig.isDummy) {
      const work = findWorkById(workId);
      if (!work) return { collected: false };
      const key = this.likeKey(userId, workId);
      if (add) {
        if (!this.dummyCollects.has(key)) {
          this.dummyCollects.add(key);
          work.collectCount += 1;
          work.isCollected = true;
        }
      } else {
        if (this.dummyCollects.has(key)) {
          this.dummyCollects.delete(key);
          work.collectCount = Math.max(0, work.collectCount - 1);
          work.isCollected = false;
        }
      }
      return { collected: add, collectCount: work.collectCount };
    }

    if (add) {
      await this.prisma.userCollect.upsert({
        where: { userId_workId: { userId, workId } },
        create: { userId, workId },
        update: {},
      });
      await this.prisma.work.update({
        where: { id: workId },
        data: { collectCount: { increment: 1 } },
      });
    } else {
      await this.prisma.userCollect.deleteMany({ where: { userId, workId } });
      await this.prisma.work.update({
        where: { id: workId },
        data: { collectCount: { decrement: 1 } },
      });
    }

    const work = await this.prisma.work.findUnique({
      where: { id: workId },
      select: { collectCount: true },
    });
    return { collected: add, collectCount: work?.collectCount ?? 0 };
  }
}

// ─── Controller ──────────────────────────────────────────────────────────────

@Controller('works/:workId')
class InteractionsController {
  constructor(private interactionsService: InteractionsService) {}

  @Post('like')
  @HttpCode(HttpStatus.OK)
  like(@Param('workId') workId: string, @CurrentUser() user: JwtPayload) {
    return this.interactionsService.toggleLike(user.sub, workId, true);
  }

  @Delete('like')
  @HttpCode(HttpStatus.OK)
  unlike(@Param('workId') workId: string, @CurrentUser() user: JwtPayload) {
    return this.interactionsService.toggleLike(user.sub, workId, false);
  }

  @Post('collect')
  @HttpCode(HttpStatus.OK)
  collect(@Param('workId') workId: string, @CurrentUser() user: JwtPayload) {
    return this.interactionsService.toggleCollect(user.sub, workId, true);
  }

  @Delete('collect')
  @HttpCode(HttpStatus.OK)
  uncollect(@Param('workId') workId: string, @CurrentUser() user: JwtPayload) {
    return this.interactionsService.toggleCollect(user.sub, workId, false);
  }
}

// ─── Module ──────────────────────────────────────────────────────────────────

@Module({
  controllers: [InteractionsController],
  providers: [InteractionsService, PrismaService, AppConfigService],
})
export class InteractionsModule {}
