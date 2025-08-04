import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 🔍 Debug — log if body is read
  app.use((req, res, next) => {
    req.on('data', () => {
      console.warn('⚠️ BODY IS BEING READ BEFORE PROXY!');
    });
    next();
  });

  await app.listen(3000);
}

bootstrap();
