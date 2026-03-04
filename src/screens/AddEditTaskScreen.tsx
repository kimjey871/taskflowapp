import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { TaskForm } from '../components/TaskForm';
import { Priority } from '../lib/database.types';
import { Screen } from '../components/BottomNav';

interface AddEditTaskScreenProps {
  taskId: string | null;
  onNavigate: (screen: Screen) => void;
}

export function AddEditTaskScreen({ taskId, onNavigate }: AddEditTaskScreenProps) {
  const { addTask, updateTask, getTaskById } = useTasks();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const task = taskId && taskId !== 'new' ? getTaskById(taskId) : null;
  const isEditMode = !!task;

  const initialData = task
    ? {
        title: task.title,
        description: task.description,
        priority: task.priority,
        dueDate: task.due_date ? new Date(task.due_date) : null,
      }
    : undefined;

  const handleSubmit = async (
    title: string,
    description: string,
    priority: Priority,
    dueDate: Date | null
  ) => {
    setIsLoading(true);
    setError(null);

    try {
      if (isEditMode && task) {
        await updateTask(task.id, {
          title,
          description,
          priority,
          due_date: dueDate?.toISOString() || null,
        });
      } else {
        await addTask(title, description, priority, dueDate);
      }
      onNavigate('tasks');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save task');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-screen-xl mx-auto p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center mb-6">
          <button
            onClick={() => onNavigate('tasks')}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors mr-3"
            aria-label="Go back"
          >
            <ArrowLeft size={24} className="text-gray-700 dark:text-gray-300" />
          </button>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {isEditMode ? 'Edit Task' : 'Add New Task'}
          </h1>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-red-800 dark:text-red-200">{error}</p>
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <TaskForm
            initialData={initialData}
            onSubmit={handleSubmit}
            onCancel={() => onNavigate('tasks')}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}
