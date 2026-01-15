import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTimeEntryDto } from './dto/create-time-entry.dto';

const MAX_HOURS_PER_DAY = 24;

@Injectable()
export class TimeEntriesService {
  constructor(private prisma: PrismaService) {}

  async create(createTimeEntryDto: CreateTimeEntryDto) {
    const { date, projectId, hours, description } = createTimeEntryDto;

    // перевіряємо чи існує проєкт з таким ID
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new BadRequestException('Project not found');
    }

    // визначаємо початок і кінець дня для вибраної дати
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);  // 00:00:00.000
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);  // 23:59:59.999

    // всі існуючі записи для цієї дати
    const existingEntries = await this.prisma.timeEntry.findMany({
      where: {
        date: {
          gte: startOfDay,  // greater than or equal (>=)
          lte: endOfDay,    // less than or equal (<=)
        },
      },
    });

    // рахуємо загальну кількість годин за цей день
    const totalHours = existingEntries.reduce((sum, entry) => sum + entry.hours, 0);

    // перевіряємо чи не перевищимо ліміт 24 години
    if (totalHours + hours > MAX_HOURS_PER_DAY) {
      throw new BadRequestException(
        `Cannot exceed ${MAX_HOURS_PER_DAY} hours per day. Current: ${totalHours}h, trying to add: ${hours}h`,
      );
    }

    // створюємо новий запис в базі даних
    return this.prisma.timeEntry.create({
      data: {
        date: new Date(date),
        hours,
        description,
        projectId,
      },
      include: {
        project: true,  // додаємо дані проєкту в відповідь
      },
    });
  }

  // отримуємо всі записи часу з даними проєктів, відсортовані за датою
  async findAll() {
    return this.prisma.timeEntry.findMany({
      include: {
        project: true,  // JOIN з таблицею Project
      },
      orderBy: {
        date: 'desc',  // найновіші записи зверху
      },
    });
  }
}