import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  // створюємо NestJS додаток з AppModule
  const app = await NestFactory.create(AppModule);
  
  app.enableCors();
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,              // Видаляє поля які не описані в DTO
      forbidNonWhitelisted: true,   // Повертає помилку якщо є зайві поля
      transform: true,              // Автоматично конвертує типи
    }),
  );
  
  await app.listen(3001);
  console.log('Backend running on http://localhost:3001');
}

bootstrap();