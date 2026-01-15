import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

// сервіс для роботи з базою даних через Prisma
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  // підключаємось до БД коли модуль ініціалізується
  async onModuleInit() {
    await this.$connect();
  }

  // відключаємось від БД коли модуль знищується, при зупинці сервера
  async onModuleDestroy() {
    await this.$disconnect();
  }
}