import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { logger: ['log', 'warn', 'error'] });
  const allowedOrigins = [
    process.env.ADMIN_ORIGIN || 'http://localhost:3000',
    'http://localhost:8081'
  ];
  app.enableCors({ origin: allowedOrigins, methods: ['GET', 'OPTIONS'] });
  app.enableShutdownHooks();
  const port = Number(process.env.PORT || 4000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be a valid TCP port.');
  await app.listen(port, '0.0.0.0');
}
void bootstrap();
