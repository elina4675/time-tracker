import { IsDateString, IsInt, IsNotEmpty, IsNumber, IsString, Max, Min } from 'class-validator';

// DTO (Data Transfer Object) для створення запису часу
// описує які дані приходять від клієнта і як їх валідувати
export class CreateTimeEntryDto {
  // дата у форматі ISO YYYY-MM-DD
  @IsDateString()
  @IsNotEmpty()
  date: string;

  // ID проєкту ціле число
  @IsInt()
  @IsNotEmpty()
  projectId: number;

  // кількість годин від 0.1 до 24
  @IsNumber()
  @Min(0.1)
  @Max(24)
  hours: number;

  // опис виконаної роботи, не порожній рядок
  @IsString()
  @IsNotEmpty()
  description: string;
}