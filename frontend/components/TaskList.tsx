'use client';

import { useState, useEffect } from 'react';
import { TaskResponse } from '@/types/task';
import TaskItem from './TaskItem';
import EmptyState from './EmptyState';
import { listTasks } from '@/lib/api';
import { clientAuth } from '@/lib/client-auth';

export default function TaskList() {
  const [tasks, setTasks] = useState<TaskResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError(null);

        // Get the current user session to extract user ID
        const session = await clientAuth.getSession();

        if (!session || !session.user) {
          // Redirect to login if not authenticated
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
          return;
        }

        // Extract user ID from session
        const userId = session.user.id; // Get user ID from the decoded JWT token

        const result = await listTasks(userId);

        if (result.success && result.data) {
          setTasks(result.data.tasks || []);
        } else {
          setError(result.error || 'Failed to load tasks');
        }
      } catch (err) {
        setError('An unexpected error occurred');
        console.error('Error fetching tasks:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-2xl rounded-3xl border border-gray-800/50 overflow-hidden shadow-2xl shadow-purple-900/10 p-8">
        <div className="flex flex-col items-center justify-center py-12">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-8 h-8 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>
          <p className="text-gray-300 mt-6 text-lg">Loading your tasks...</p>
          <p className="text-gray-500 mt-2 text-sm">Please wait while we fetch your tasks</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl bg-red-500/10 border border-red-500/30 p-6 backdrop-blur-xl shadow-2xl shadow-red-900/10">
        <div className="flex items-center">
          <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center mr-3">
            <svg className="w-3 h-3 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="text-red-300">{error}</div>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="bg-gradient-to-br from-gray-900/40 to-gray-950/40 backdrop-blur-2xl rounded-3xl border border-gray-800/50 overflow-hidden shadow-2xl shadow-purple-900/10 p-2">
      <div className="pb-2 pt-4 px-4">
        <h3 className="text-lg font-semibold text-gray-300 flex items-center">
          <svg className="w-5 h-5 mr-2 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Your Tasks ({tasks.length})
        </h3>
      </div>
      <ul className="space-y-3">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}