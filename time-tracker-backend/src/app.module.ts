import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { ProjectsModule } from './projects/projects.module';
import { TimeEntriesModule } from './time-entries/time-entries.module';

// головний модуль додатку, він підключає всі інші модулі
@Module({
  imports: [
    PrismaModule,        // база даних
    ProjectsModule,      // модуль проєктів
    TimeEntriesModule,   // модуль записів часу
  ],
})
export class AppModule {}