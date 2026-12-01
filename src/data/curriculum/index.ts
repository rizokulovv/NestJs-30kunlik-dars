import type { DayLesson } from '../../types/curriculum';
import { week1Days } from './week1';
import { week2Days } from './week2';
import { week3Days } from './week3';
import { week4Days } from './week4';
export { weeksMeta } from './weeksMeta';

export const allDays: DayLesson[] = [
  ...week1Days,
  ...week2Days,
  ...week3Days,
  ...week4Days,
];

export function getDayLesson(dayNumber: number): DayLesson | undefined {
  return allDays.find((d) => d.dayNumber === dayNumber);
}
