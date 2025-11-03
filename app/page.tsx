'use client';

import { useState, useEffect } from 'react';
import { Reminder } from '@/lib/types';
import ReminderCard from '@/components/ReminderCard';
import AddReminderModal from '@/components/AddReminderModal';

type Tab = 'doing' | 'coming' | 'done';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('doing');
  const [doingReminders, setDoingReminders] = useState<Reminder[]>([]);
  const [comingReminders, setComingReminders] = useState<Reminder[]>([]);
  const [doneReminders, setDoneReminders] = useState<Reminder[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [dbConfigured, setDbConfigured] = useState(true);

  // 初始化数据库
  useEffect(() => {
    fetch('/api/init')
      .then(res => res.json())
      .then((data) => {
        if (data.success === false && data.error === 'Database not configured') {
          setDbConfigured(false);
          setLoading(false);
        } else {
          loadReminders();
        }
      })
      .catch(err => {
        console.error('Error initializing DB:', err);
        setDbConfigured(false);
        setLoading(false);
      });
  }, []);

  const loadReminders = async () => {
    setLoading(true);
    try {
      // 由于我们需要从客户端获取数据，我们将使用客户端渲染
      // 在实际应用中，这应该通过API路由来完成
      const response = await fetch('/api/data');
      const data = await response.json();
      
      setDoingReminders(data.doing || []);
      setComingReminders(data.coming || []);
      setDoneReminders(data.done || []);
    } catch (error) {
      console.error('Error loading reminders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddReminder = async (reminder: {
    name: string;
    importance: number;
    deadline: string;
    start_time: string;
  }) => {
    try {
      const response = await fetch('/api/reminders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reminder),
      });

      if (response.ok) {
        loadReminders();
      } else {
        alert('添加失败');
      }
    } catch (error) {
      console.error('Error adding reminder:', error);
      alert('添加失败');
    }
  };

  const handleMarkDone = async (id: number) => {
    try {
      const response = await fetch(`/api/reminders/${id}`, {
        method: 'PATCH',
      });

      if (response.ok) {
        loadReminders();
      } else {
        alert('更新失败');
      }
    } catch (error) {
      console.error('Error marking done:', error);
      alert('更新失败');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这个提醒吗？')) {
      return;
    }

    try {
      const response = await fetch(`/api/reminders/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        loadReminders();
      } else {
        alert('删除失败');
      }
    } catch (error) {
      console.error('Error deleting reminder:', error);
      alert('删除失败');
    }
  };

  const renderReminders = () => {
    let reminders: Reminder[] = [];
    let showTime: 'deadline' | 'start_time' | 'finish_time' = 'deadline';
    let showScale = false;
    let showActions = false;

    if (activeTab === 'doing') {
      reminders = doingReminders;
      showTime = 'deadline';
      showScale = true;
      showActions = true;
    } else if (activeTab === 'coming') {
      reminders = comingReminders;
      showTime = 'start_time';
      showActions = true;
    } else {
      reminders = doneReminders;
      showTime = 'finish_time';
    }

    if (!dbConfigured) {
      return (
        <div className="text-center py-12">
          <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-yellow-800 mb-4">⚠️ 数据库未配置</h3>
            <p className="text-yellow-700 mb-4">
              请先配置 Postgres 数据库才能使用此应用。
            </p>
            <div className="text-left bg-white p-4 rounded border border-yellow-300 mb-4">
              <p className="text-sm text-gray-700 font-semibold mb-2">本地开发：</p>
              <p className="text-sm text-gray-600 mb-2">1. 在项目根目录创建 .env 文件</p>
              <p className="text-sm text-gray-600 mb-2">2. 添加 Postgres 环境变量（参考 .env.example）</p>
              <p className="text-sm text-gray-600">3. 重新运行 npm run dev</p>
            </div>
            <div className="text-left bg-white p-4 rounded border border-yellow-300">
              <p className="text-sm text-gray-700 font-semibold mb-2">Vercel 部署：</p>
              <p className="text-sm text-gray-600 mb-2">1. 在 Vercel 项目中创建 Postgres 数据库</p>
              <p className="text-sm text-gray-600">2. 重新部署项目</p>
            </div>
          </div>
        </div>
      );
    }

    if (loading) {
      return <div className="text-center py-8 text-gray-600">加载中...</div>;
    }

    if (reminders.length === 0) {
      return <div className="text-center py-8 text-gray-600">暂无事项</div>;
    }

    return (
      <div className={`grid gap-4 ${showScale ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'}`}>
        {reminders.map((reminder) => (
          <ReminderCard
            key={reminder.id}
            reminder={reminder}
            showTime={showTime}
            showScale={showScale}
            onMarkDone={showActions ? handleMarkDone : undefined}
            onDelete={showActions ? handleDelete : undefined}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-gray-900">Carefree Reminder</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab('doing')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'doing'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              进行中 (Doing)
            </button>
            <button
              onClick={() => setActiveTab('coming')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'coming'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              即将开始 (Coming)
            </button>
            <button
              onClick={() => setActiveTab('done')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'done'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              已完成 (Done)
            </button>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors"
          >
            + 添加事项
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          {renderReminders()}
        </div>
      </div>

      <AddReminderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddReminder}
      />
    </div>
  );
}

