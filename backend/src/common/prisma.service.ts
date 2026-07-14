import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import type { PrismaClient } from '@prisma/client';

// Declaration merging lets TypeScript accept prismaService.user, .work, etc.
// In dummy mode these methods are never called; in DB mode they're wired up in onModuleInit.
// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
export interface PrismaService extends PrismaClient {}

@Injectable()
// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    if (process.env.DATA_SOURCE !== 'dummy') {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { PrismaClient } = require('@prisma/client');
      const client = new PrismaClient();
      Object.assign(this, client);
      Object.setPrototypeOf(this, Object.getPrototypeOf(client));
      await (this as any).$connect();
    }
  }

  async onModuleDestroy() {
    if (typeof (this as any).$disconnect === 'function') {
      await (this as any).$disconnect();
    }
  }
}
