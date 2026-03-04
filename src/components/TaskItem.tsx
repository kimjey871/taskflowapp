import { Task } from '../lib/database.types';
import { Calendar, Trash2 } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string, currentStatus: boolean) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}

const priorityColors = {
  LOW: 'bg-green-500',
  MEDIUM: 'bg-yellow-500',
  HIGH: 'bg-red-500',
};

export function TaskItem({ task, onToggleComplete, onDelete, onEdit }: TaskItemProps) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div
      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-all"
      role="article"
      aria-label={`Task: ${task.title}`}
    >
      <div className="flex items-start space-x-3">
        <input
          type="checkbox"
          checked={task.is_completed}
          onChange={() => onToggleComplete(task.id, task.is_completed)}
          className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
          aria-label={`Mark task "${task.title}" as ${task.is_completed ? 'incomplete' : 'complete'}`}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <button
              onClick={() => onEdit(task.id)}
              className="text-left flex-1"
              aria-label={`Edit task "${task.title}"`}
            >
              <h3
                className={`text-base font-medium ${
                  task.is_completed
                    ? 'line-through text-gray-500 dark:text-gray-400'
                    : 'text-gray-900 dark:text-white'
                } transition-all duration-300`}
              >
                {task.title}
              </h3>
              {task.description && (
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  {task.description}
                </p>
              )}
            </button>

            <div className="flex items-center space-x-2 ml-2">
              <span
                className={`w-3 h-3 rounded-full ${priorityColors[task.priority]}`}
                aria-label={`Priority: ${task.priority}`}
              />
              <button
                onClick={() => onDelete(task.id)}
                className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                aria-label={`Delete task "${task.title}"`}
              >
                <Trash2 size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          {task.due_date && (
            <div className="flex items-center mt-2 text-xs text-gray-500 dark:text-gray-400">
              <Calendar size={14} className="mr-1" aria-hidden="true" />
              <span>{formatDate(task.due_date)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
