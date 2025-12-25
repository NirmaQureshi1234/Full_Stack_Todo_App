'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TaskCreateRequest, TaskUpdateRequest, TaskResponse } from '@/types/task';
import { createTask, updateTask } from '@/lib/api';
import { clientAuth } from '@/lib/client-auth';
import Link from 'next/link';

interface TaskFormProps {
  initialData?: (TaskCreateRequest & { id?: number; completed?: boolean }) | TaskResponse; // For both create and update
  isEdit?: boolean; // Whether this is for editing or creating
}

export default function TaskForm({ initialData, isEdit = false }: TaskFormProps) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Get the current user session to extract user ID
    const session = await clientAuth.getSession();

    if (!session || !session.user) {
      setError('You must be logged in to save tasks');
      setLoading(false);
      return;
    }

    const userId = session.user.id;

    try {
      let result;
      if (isEdit && initialData?.id) {
        // For update, we need to send the complete task data as required by TaskUpdateRequest
        const taskData: TaskUpdateRequest = {
          title,
          description: description || "", // TaskUpdateRequest requires description as string (can be empty)
          completed: (initialData as TaskResponse)?.completed || (initialData as TaskCreateRequest & { completed?: boolean })?.completed || false
        };
        result = await updateTask(userId, initialData.id, taskData);
      } else {
        // For create, we send TaskCreateRequest data
        const taskData: TaskCreateRequest = {
          title,
          description: description || undefined // Use undefined instead of empty string for optional field
        };
        result = await createTask(userId, taskData);
      }

      if (result.success) {
        // Redirect to tasks page on success
        router.push('/tasks');
        router.refresh();
      } else {
        setError(result.error || 'Failed to save task');
      }
    } catch (err) {
      setError('An unexpected error occurred');
      console.error('Error saving task:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800/30 p-8">
      {error && (
        <div className="rounded-2xl bg-red-500/10 border border-red-500/30 p-6 backdrop-blur-xl mb-6">
          <div className="flex items-center">
            <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center mr-3">
              <svg className="w-3 h-3 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-red-300">{error}</div>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
          Title *
        </label>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <input
            id="title"
            name="title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={200}
            className="relative w-full px-4 py-3.5 bg-gray-900/50 border border-gray-700/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all duration-300 hover:border-gray-600/50"
            placeholder="Enter task title (1-200 characters)"
          />
          <p className="mt-2 text-sm text-gray-500">
            {title.length}/200 characters
          </p>
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
          Description
        </label>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <textarea
            id="description"
            name="description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={1000}
            className="relative w-full px-4 py-3.5 bg-gray-900/50 border border-gray-700/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all duration-300 hover:border-gray-600/50 resize-none"
            placeholder="Enter task description (optional, max 1000 characters)"
          />
          <p className="mt-2 text-sm text-gray-500">
            {description.length}/1000 characters
          </p>
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Link
          href="/tasks"
          className="inline-flex items-center px-5 py-2.5 border border-gray-700 text-sm font-medium rounded-xl text-gray-300 bg-gray-800/30 hover:bg-gray-700/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-300"
        >
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Cancel
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="group relative py-2.5 px-5 rounded-xl text-sm font-semibold text-white overflow-hidden transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {/* Button background */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-violet-600 to-pink-600 rounded-xl" />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-700 via-violet-700 to-pink-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
          
          {/* Button content */}
          <span className="relative flex items-center justify-center">
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {isEdit ? 'Updating...' : 'Creating...'}
              </>
            ) : (
              <>
                {isEdit ? (
                  <>
                    <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Update Task
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Create Task
                  </>
                )}
              </>
            )}
          </span>
          
          {/* Button glow */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
        </button>
      </div>
    </form>
  );
}