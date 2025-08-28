import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: process.env.FRONTEND_URL || true });
  const port = Number(process.env.PORT) || 4000; // 4000 para no chocar con Next
  await app.listen(port);
  console.log(`API on http://localhost:${port}`);
}
bootstrap();
