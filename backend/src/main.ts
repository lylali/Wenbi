import { NestFactory, Reflector } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { AppConfigService } from './config/app-config.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,        // strip unknown fields
      forbidNonWhitelisted: false,
      transform: true,         // auto-transform types
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // CORS for mobile app
  app.enableCors({
    origin: ['http://localhost:8081', 'http://localhost:19006', 'exp://'],
    credentials: true,
  });

  // Global prefix
  app.setGlobalPrefix('api');

  const config = app.get(AppConfigService);
  await app.listen(config.port);

  console.log(`\n🚀 API running on http://localhost:${config.port}/api`);
  console.log(`📦 Data source: ${config.dataSource.toUpperCase()}\n`);
}

bootstrap();
