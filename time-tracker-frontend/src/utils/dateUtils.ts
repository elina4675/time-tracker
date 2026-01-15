import { format } from 'date-fns';

export const formatDate = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'yyyy-MM-dd');  // 2026-01-15
};

export const formatDisplayDate = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'MMMM dd, yyyy');  // January 15, 2026
};

// повертає дату у форматі YYYY-MM-DD
export const getTodayDate = (): string => {
  return formatDate(new Date());
};