import { Module } from '@nestjs/common';
import { TimeEntriesService } from './time-entries.service';
import { TimeEntriesController } from './time-entries.controller';

@Module({
  controllers: [TimeEntriesController],  // реєструємо контролер
  providers: [TimeEntriesService],       // реєструємо сервіс
})
export class TimeEntriesModule {}