import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  BadRequestException,
  Module,
  Injectable,
} from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { IsString, Length, Matches } from 'class-validator';
import { AppConfigService } from '../../config/app-config.service';
import { PrismaService } from '../../common/prisma.service';
import { JwtPayload } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import {
  DUMMY_USERS,
  findUserByPhone,
} from '../../common/dummy-data';

// ─── DTOs ────────────────────────────────────────────────────────────────────

class SendCodeDto {
  @IsString()
  @Matches(/^1[3-9]\d{9}$/, { message: '请输入有效的手机号' })
  phone: string;
}

class LoginDto {
  @IsString()
  @Matches(/^1[3-9]\d{9}$/, { message: '请输入有效的手机号' })
  phone: string;

  @IsString()
  @Length(6, 6, { message: '验证码为6位数字' })
  @Matches(/^\d{6}$/, { message: '验证码为6位数字' })
  code: string;
}

// ─── Strategy ────────────────────────────────────────────────────────────────

@Injectable()
class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private appConfig: AppConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: appConfig.jwtSecret,
    });
  }

  validate(payload: JwtPayload) {
    return payload;
  }
}

// ─── Service ─────────────────────────────────────────────────────────────────

@Injectable()
class AuthService {
  constructor(
    private jwt: JwtService,
    private prisma: PrismaService,
    private appConfig: AppConfigService,
  ) {}

  async sendCode(phone: string): Promise<{ message: string }> {
    // In production: send real SMS via Alibaba Cloud SMS
    // In dummy/dev: just acknowledge
    console.log(`[DEV] OTP for ${phone}: 123456`);
    return { message: '验证码已发送（开发模式：使用 123456）' };
  }

  async login(phone: string, code: string) {
    if (this.appConfig.isDummy) {
      return this.loginDummy(phone, code);
    }
    return this.loginDb(phone, code);
  }

  private async loginDummy(phone: string, code: string) {
    // Dev: any 6-digit code works, or specifically 123456
    if (!/^\d{6}$/.test(code)) {
      throw new BadRequestException('验证码错误');
    }

    let user = findUserByPhone(phone);

    // Auto-create dummy user for unknown phones
    if (!user) {
      user = {
        id: `user-dummy-${Date.now()}`,
        phone,
        nickname: `用户${phone.slice(-4)}`,
        isAuthor: false,
        createdAt: new Date().toISOString(),
      };
    }

    return this.buildTokenResponse(user.id, user.phone, user.isAuthor);
  }

  private async loginDb(phone: string, code: string) {
    // Production: validate code from Redis/cache
    // For now, same logic but against real DB
    let user = await this.prisma.user.findUnique({ where: { phone } });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          phone,
          nickname: `用户${phone.slice(-4)}`,
          isAuthor: false,
        },
      });
    }

    return this.buildTokenResponse(user.id, user.phone, user.isAuthor);
  }

  private buildTokenResponse(userId: string, phone: string, isAuthor: boolean) {
    const payload: JwtPayload = { sub: userId, phone, isAuthor };
    return {
      accessToken: this.jwt.sign(payload),
      user: { id: userId, phone, isAuthor },
    };
  }
}

// ─── Controller ──────────────────────────────────────────────────────────────

@Controller('auth')
class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('send-code')
  @HttpCode(HttpStatus.OK)
  sendCode(@Body() dto: SendCodeDto) {
    return this.authService.sendCode(dto.phone);
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto.phone, dto.code);
  }
}

// ─── Module ──────────────────────────────────────────────────────────────────

@Module({
  imports: [
    ConfigModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: config.get<string>('JWT_EXPIRES_IN', '7d') },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, AppConfigService, PrismaService],
  exports: [JwtModule, AuthService],
})
export class AuthModule {}
