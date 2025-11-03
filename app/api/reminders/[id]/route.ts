import { NextRequest, NextResponse } from 'next/server';
import { markReminderDone, deleteReminder } from '@/lib/db';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const success = await markReminderDone(id);
    
    if (success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json(
        { error: '更新提醒失败' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in PATCH /api/reminders/[id]:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const success = await deleteReminder(id);
    
    if (success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json(
        { error: '删除提醒失败' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in DELETE /api/reminders/[id]:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

