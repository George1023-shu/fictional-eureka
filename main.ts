import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.enableCors({ origin: true, credentials: true });

  // Serve frontend static files in production
  const clientDist = join(process.cwd(), 'dist', 'client');
  app.useStaticAssets(clientDist);

  const port = Number(process.env.PORT || '3000');
  const logger = new Logger('Bootstrap');
  await app.listen(port, '0.0.0.0');
  logger.log(`Server running on port ${port}`);
}
bootstrap();
