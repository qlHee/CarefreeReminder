import { sql } from '@vercel/postgres';
import { Reminder } from './types';

// 检查是否配置了数据库
function isDatabaseConfigured(): boolean {
  return !!(
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL
  );
}

export async function initDB() {
  if (!isDatabaseConfigured()) {
    console.warn('Database not configured. Please set up Postgres environment variables.');
    return { success: false, error: 'Database not configured' };
  }
  
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS reminders (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        importance INTEGER NOT NULL CHECK (importance >= 1 AND importance <= 9),
        deadline TIMESTAMP NOT NULL,
        start_time TIMESTAMP NOT NULL,
        finish_time TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    return { success: true };
  } catch (error) {
    console.error('Error initializing database:', error);
    return { success: false, error };
  }
}

export async function getDoingReminders(): Promise<Reminder[]> {
  if (!isDatabaseConfigured()) {
    return [];
  }
  
  try {
    const { rows } = await sql`
      SELECT * FROM reminders 
      WHERE finish_time IS NULL 
        AND start_time <= NOW()
      ORDER BY deadline ASC
    `;
    return rows.map(row => ({
      ...row,
      deadline: new Date(row.deadline),
      start_time: new Date(row.start_time),
      finish_time: row.finish_time ? new Date(row.finish_time) : null,
      created_at: new Date(row.created_at),
    })) as Reminder[];
  } catch (error) {
    console.error('Error fetching doing reminders:', error);
    return [];
  }
}

export async function getComingReminders(): Promise<Reminder[]> {
  if (!isDatabaseConfigured()) {
    return [];
  }
  
  try {
    const { rows } = await sql`
      SELECT * FROM reminders 
      WHERE finish_time IS NULL 
        AND start_time > NOW()
      ORDER BY start_time ASC
    `;
    return rows.map(row => ({
      ...row,
      deadline: new Date(row.deadline),
      start_time: new Date(row.start_time),
      finish_time: row.finish_time ? new Date(row.finish_time) : null,
      created_at: new Date(row.created_at),
    })) as Reminder[];
  } catch (error) {
    console.error('Error fetching coming reminders:', error);
    return [];
  }
}

export async function getDoneReminders(): Promise<Reminder[]> {
  if (!isDatabaseConfigured()) {
    return [];
  }
  
  try {
    const { rows } = await sql`
      SELECT * FROM reminders 
      WHERE finish_time IS NOT NULL
      ORDER BY finish_time DESC
    `;
    return rows.map(row => ({
      ...row,
      deadline: new Date(row.deadline),
      start_time: new Date(row.start_time),
      finish_time: row.finish_time ? new Date(row.finish_time) : null,
      created_at: new Date(row.created_at),
    })) as Reminder[];
  } catch (error) {
    console.error('Error fetching done reminders:', error);
    return [];
  }
}

export async function createReminder(reminder: {
  name: string;
  importance: number;
  deadline: Date;
  start_time: Date;
}): Promise<Reminder | null> {
  if (!isDatabaseConfigured()) {
    console.error('Database not configured');
    return null;
  }
  
  try {
    const { rows } = await sql`
      INSERT INTO reminders (name, importance, deadline, start_time)
      VALUES (${reminder.name}, ${reminder.importance}, ${reminder.deadline.toISOString()}, ${reminder.start_time.toISOString()})
      RETURNING *
    `;
    const row = rows[0];
    return {
      ...row,
      deadline: new Date(row.deadline),
      start_time: new Date(row.start_time),
      finish_time: row.finish_time ? new Date(row.finish_time) : null,
      created_at: new Date(row.created_at),
    } as Reminder;
  } catch (error) {
    console.error('Error creating reminder:', error);
    return null;
  }
}

export async function markReminderDone(id: number): Promise<boolean> {
  if (!isDatabaseConfigured()) {
    return false;
  }
  
  try {
    await sql`
      UPDATE reminders 
      SET finish_time = NOW() 
      WHERE id = ${id}
    `;
    return true;
  } catch (error) {
    console.error('Error marking reminder as done:', error);
    return false;
  }
}

export async function deleteReminder(id: number): Promise<boolean> {
  if (!isDatabaseConfigured()) {
    return false;
  }
  
  try {
    await sql`DELETE FROM reminders WHERE id = ${id}`;
    return true;
  } catch (error) {
    console.error('Error deleting reminder:', error);
    return false;
  }
}

