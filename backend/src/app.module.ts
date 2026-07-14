import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { AuthModule } from './modules/auth/auth.module';
import { WorksModule } from './modules/works/works.module';
import { AuthorsModule } from './modules/authors/authors.module';
import { InteractionsModule } from './modules/interactions/interactions.module';
import { AppConfigService } from './config/app-config.service';
import { PrismaService } from './common/prisma.service';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    WorksModule,
    AuthorsModule,
    InteractionsModule,
  ],
  providers: [
    AppConfigService,
    PrismaService,
    {
      // Apply JWT guard globally; individual routes opt out with @Public()
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
