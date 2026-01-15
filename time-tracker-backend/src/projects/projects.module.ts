import { Module } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectsController } from './projects.controller';

@Module({
  controllers: [ProjectsController],  // реєструємо контролер
  providers: [ProjectsService],       // реєструємо сервіс
})
export class ProjectsModule {}