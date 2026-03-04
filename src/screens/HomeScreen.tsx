import { Plus, CheckCircle2, Clock } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { Screen } from '../components/BottomNav';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
  onQuickAdd: () => void;
}

export function HomeScreen({ onNavigate, onQuickAdd }: HomeScreenProps) {
  const { stats, loading } = useTasks();

  return (
    <div className="max-w-screen-xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          TaskFlow
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Stay organized and productive
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium mb-1">Total Tasks</p>
              <p className="text-4xl font-bold">
                {loading ? '...' : stats.total}
              </p>
            </div>
            <div className="bg-white/20 p-3 rounded-lg">
              <Clock size={32} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium mb-1">Completed</p>
              <p className="text-4xl font-bold">
                {loading ? '...' : stats.completed}
              </p>
            </div>
            <div className="bg-white/20 p-3 rounded-lg">
              <CheckCircle2 size={32} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium mb-1">Pending</p>
              <p className="text-4xl font-bold">
                {loading ? '...' : stats.pending}
              </p>
            </div>
            <div className="bg-white/20 p-3 rounded-lg">
              <Clock size={32} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={() => onNavigate('tasks')}
          className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 text-left hover:shadow-md transition-shadow"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            View All Tasks
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Manage and organize your tasks
          </p>
        </button>

        <button
          onClick={onQuickAdd}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-6 text-left transition-colors flex items-center justify-between"
        >
          <div>
            <h3 className="text-lg font-semibold mb-2">Quick Add Task</h3>
            <p className="text-sm text-blue-100">Create a new task quickly</p>
          </div>
          <Plus size={32} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
