export interface Reminder {
  id: number;
  name: string;
  importance: number; // 1-9
  deadline: Date;
  start_time: Date;
  finish_time: Date | null;
  created_at: Date;
}

export type ReminderInput = Omit<Reminder, 'id' | 'created_at'>;

