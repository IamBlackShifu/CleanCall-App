import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { readDemoConfig } from './config';

async function bootstrap(): Promise<void> {
  const config = readDemoConfig(process.env);
  const app = await NestFactory.create(AppModule, { logger: ['log', 'warn', 'error'] });
  app.enableCors({ origin: config.allowedOrigins, methods: ['GET', 'OPTIONS'] });
  app.enableShutdownHooks();
  await app.listen(config.port, config.host);
}
void bootstrap();
