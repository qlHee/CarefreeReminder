'use client';

import { Reminder } from '@/lib/types';
import { getImportanceColor, getImportanceScale, formatDateTime } from '@/lib/utils';

interface ReminderCardProps {
  reminder: Reminder;
  showTime: 'deadline' | 'start_time' | 'finish_time';
  showScale?: boolean; // 是否显示大小缩放（仅Doing页面）
  onMarkDone?: (id: number) => void;
  onDelete?: (id: number) => void;
}

export default function ReminderCard({
  reminder,
  showTime,
  showScale = false,
  onMarkDone,
  onDelete,
}: ReminderCardProps) {
  const backgroundColor = getImportanceColor(reminder.importance);
  const scale = showScale ? getImportanceScale(reminder.importance) : 1;
  
  let timeValue: Date | null = null;
  let timeLabel = '';
  
  if (showTime === 'deadline') {
    timeValue = reminder.deadline;
    timeLabel = '截止时间';
  } else if (showTime === 'start_time') {
    timeValue = reminder.start_time;
    timeLabel = '开始时间';
  } else if (showTime === 'finish_time' && reminder.finish_time) {
    timeValue = reminder.finish_time;
    timeLabel = '完成时间';
  }

  // 基础大小，然后根据scale缩放
  const baseSize = 80; // 最小尺寸
  const actualSize = baseSize * scale;
  
  return (
    <div
      className="rounded-lg shadow-md p-4 transition-all hover:shadow-lg flex flex-col justify-between border border-gray-200"
      style={{
        backgroundColor,
        minHeight: showScale ? `${actualSize}px` : '100px',
        width: showScale ? `${actualSize * 2}px` : 'auto',
        fontSize: showScale ? `${12 + scale * 2}px` : '14px',
      }}
    >
      <div>
        <h3 className="font-bold mb-2 text-gray-900" style={{ fontSize: showScale ? `${14 + scale * 2}px` : '16px' }}>
          {reminder.name}
        </h3>
        <p className="text-gray-700 text-sm mb-1">
          重要性: {reminder.importance}
        </p>
        {timeValue && (
          <p className="text-gray-700 text-sm">
            {timeLabel}: {formatDateTime(timeValue)}
          </p>
        )}
      </div>
      
      <div className="flex gap-2 mt-3">
        {onMarkDone && (
          <button
            onClick={() => onMarkDone(reminder.id)}
            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-xs"
          >
            完成
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(reminder.id)}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
          >
            删除
          </button>
        )}
      </div>
    </div>
  );
}

