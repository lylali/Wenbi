import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  ConflictException,
  NotFoundException,
  Module,
  Injectable,
} from '@nestjs/common';
import { IsString, IsOptional, MinLength, MaxLength } from 'class-validator';
import { AppConfigService } from '../../config/app-config.service';
import { PrismaService } from '../../common/prisma.service';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import {
  DUMMY_AUTHORS,
  DUMMY_USERS,
  findAuthorById,
  getWorksByAuthor,
} from '../../common/dummy-data';

// ─── DTOs ────────────────────────────────────────────────────────────────────

class RegisterAuthorDto {
  @IsString()
  @MinLength(1)
  @MaxLength(20)
  penName: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  bio?: string;
}

// ─── Service ─────────────────────────────────────────────────────────────────

@Injectable()
class AuthorsService {
  constructor(
    private prisma: PrismaService,
    private appConfig: AppConfigService,
  ) {}

  async registerAsAuthor(userId: string, dto: RegisterAuthorDto) {
    if (this.appConfig.isDummy) {
      const existing = DUMMY_AUTHORS.find((a) => a.userId === userId);
      if (existing) throw new ConflictException('已经是作者了');

      const user = DUMMY_USERS.find((u) => u.id === userId);
      const newAuthor = {
        id: `author-dummy-${Date.now()}`,
        userId,
        penName: dto.penName,
        bio: dto.bio,
        totalFollowers: 0,
        user,
      };
      DUMMY_AUTHORS.push(newAuthor as any);
      if (user) user.isAuthor = true;
      return newAuthor;
    }

    // Check not already an author
    const existing = await this.prisma.authorProfile.findUnique({
      where: { userId },
    });
    if (existing) throw new ConflictException('已经是作者了');

    // Create author profile and update user flag atomically
    const [author] = await this.prisma.$transaction([
      this.prisma.authorProfile.create({
        data: { userId, penName: dto.penName, bio: dto.bio },
        include: { user: true },
      }),
      this.prisma.user.update({
        where: { id: userId },
        data: { isAuthor: true },
      }),
    ]);

    return author;
  }

  async getAuthorById(id: string) {
    if (this.appConfig.isDummy) {
      const author = findAuthorById(id);
      if (!author) throw new NotFoundException('作者不存在');
      const works = getWorksByAuthor(id).filter((w) => w.status === 'published');
      return { ...author, works };
    }

    const author = await this.prisma.authorProfile.findUnique({
      where: { id },
      include: {
        user: true,
        works: {
          where: { status: 'published' },
          orderBy: { publishedAt: 'desc' },
        },
      },
    });
    if (!author) throw new NotFoundException('作者不存在');
    return author;
  }

  async getMyProfile(userId: string) {
    if (this.appConfig.isDummy) {
      const author = DUMMY_AUTHORS.find((a) => a.userId === userId);
      if (!author) throw new NotFoundException('尚未注册为作者');
      const works = getWorksByAuthor(author.id);
      return { ...author, works };
    }

    const author = await this.prisma.authorProfile.findUnique({
      where: { userId },
      include: {
        user: true,
        works: { orderBy: { createdAt: 'desc' } },
      },
    });
    if (!author) throw new NotFoundException('尚未注册为作者');
    return author;
  }
}

// ─── Controller ──────────────────────────────────────────────────────────────

@Controller('authors')
class AuthorsController {
  constructor(private authorsService: AuthorsService) {}

  @Post('register')
  register(@Body() dto: RegisterAuthorDto, @CurrentUser() user: JwtPayload) {
    return this.authorsService.registerAsAuthor(user.sub, dto);
  }

  @Get('me')
  getMe(@CurrentUser() user: JwtPayload) {
    return this.authorsService.getMyProfile(user.sub);
  }

  @Public()
  @Get(':id')
  getAuthor(@Param('id') id: string) {
    return this.authorsService.getAuthorById(id);
  }
}

// ─── Module ──────────────────────────────────────────────────────────────────

@Module({
  controllers: [AuthorsController],
  providers: [AuthorsService, PrismaService, AppConfigService],
})
export class AuthorsModule {}
