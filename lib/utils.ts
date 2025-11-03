import { Reminder } from './types';

// 根据重要性(1-9)获取颜色
export function getImportanceColor(importance: number): string {
  // white(1) -> yellow -> red(9)
  const colors = [
    'rgb(255, 255, 255)', // 1
    'rgb(255, 250, 230)', // 2
    'rgb(255, 245, 200)', // 3
    'rgb(255, 240, 150)', // 4
    'rgb(255, 220, 100)', // 5
    'rgb(255, 180, 80)',  // 6
    'rgb(255, 140, 60)',  // 7
    'rgb(255, 100, 40)',  // 8
    'rgb(255, 60, 20)',   // 9
  ];
  return colors[importance - 1] || colors[0];
}

// 根据重要性(1-9)获取相对大小 (1 -> 1x, 9 -> 5x)
export function getImportanceScale(importance: number): number {
  // 线性映射：1->1.0, 9->5.0
  return 1 + (importance - 1) * (4 / 8);
}

// 格式化日期时间（精确到小时）
export function formatDateTime(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hour = String(date.getHours()).padStart(2, '0');
  
  return `${year}-${month}-${day} ${hour}:00`;
}

// 格式化日期用于输入框
export function formatDateTimeForInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');
  
  return `${year}-${month}-${day}T${hour}:${minute}`;
}

// 获取当前时间（用于默认开始时间）
export function getNow(): Date {
  return new Date();
}

// 获取明天这个时候（用于默认截止时间）
export function getTomorrow(): Date {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow;
}

