import { NextRequest, NextResponse } from 'next/server';
import { createReminder } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, importance, deadline, start_time } = body;

    if (!name || !importance || !deadline || !start_time) {
      return NextResponse.json(
        { error: '缺少必要字段' },
        { status: 400 }
      );
    }

    const reminder = await createReminder({
      name,
      importance: parseInt(importance),
      deadline: new Date(deadline),
      start_time: new Date(start_time),
    });

    if (reminder) {
      return NextResponse.json(reminder);
    } else {
      return NextResponse.json(
        { error: '创建提醒失败' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in POST /api/reminders:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

