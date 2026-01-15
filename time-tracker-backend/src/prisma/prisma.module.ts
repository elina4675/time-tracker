import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// @Global() робить PrismaService доступним у всіх модулях без явного імпорту
@Global()
@Module({
  providers: [PrismaService],  // реєструємо сервіс
  exports: [PrismaService],    // ккспортуємо щоб інші модулі могли використовувати
})
export class PrismaModule {}