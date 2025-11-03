import { NextResponse } from 'next/server';
import { getDoingReminders, getComingReminders, getDoneReminders } from '@/lib/db';

export async function GET() {
  try {
    const [doing, coming, done] = await Promise.all([
      getDoingReminders(),
      getComingReminders(),
      getDoneReminders(),
    ]);

    return NextResponse.json({
      doing,
      coming,
      done,
    });
  } catch (error) {
    console.error('Error fetching reminders:', error);
    return NextResponse.json(
      { error: '获取数据失败' },
      { status: 500 }
    );
  }
}

