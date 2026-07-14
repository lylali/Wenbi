import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export type DataSource = 'dummy' | 'db';

@Injectable()
export class AppConfigService {
  constructor(private config: ConfigService) {}

  get port(): number {
    return this.config.get<number>('PORT', 3000);
  }

  get jwtSecret(): string {
    return this.config.getOrThrow<string>('JWT_SECRET');
  }

  get jwtExpiresIn(): string {
    return this.config.get<string>('JWT_EXPIRES_IN', '7d');
  }

  get dataSource(): DataSource {
    return this.config.get<DataSource>('DATA_SOURCE', 'dummy');
  }

  get isDummy(): boolean {
    return this.dataSource === 'dummy';
  }

  get uploadDir(): string {
    return this.config.get<string>('UPLOAD_DIR', './uploads');
  }

  get maxFileSizeMb(): number {
    return this.config.get<number>('MAX_FILE_SIZE_MB', 10);
  }

  get maxFileSizeBytes(): number {
    return this.maxFileSizeMb * 1024 * 1024;
  }
}
