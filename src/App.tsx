import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Screen, BottomNav } from './components/BottomNav';
import { QuickAddModal } from './components/QuickAddModal';
import { HomeScreen } from './screens/HomeScreen';
import { AllTasksScreen } from './screens/AllTasksScreen';
import { AddEditTaskScreen } from './screens/AddEditTaskScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { AuthScreen } from './screens/AuthScreen';
import { useTasks } from './hooks/useTasks';
import { Priority } from './lib/database.types';

function AppContent() {
  const { user, loading: authLoading } = useAuth();
  const { addTask } = useTasks();
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [editTaskId, setEditTaskId] = useState<string | null>(null);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [isQuickAddLoading, setIsQuickAddLoading] = useState(false);

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
    setEditTaskId(null);
  };

  const handleEditTask = (taskId: string) => {
    setEditTaskId(taskId);
    setCurrentScreen('tasks');
  };

  const handleQuickAdd = async (
    title: string,
    description: string,
    priority: Priority,
    dueDate: Date | null
  ) => {
    setIsQuickAddLoading(true);
    try {
      await addTask(title, description, priority, dueDate);
      setShowQuickAdd(false);
    } catch (error) {
      console.error('Failed to add task:', error);
    } finally {
      setIsQuickAddLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-16">
      {editTaskId ? (
        <AddEditTaskScreen taskId={editTaskId} onNavigate={handleNavigate} />
      ) : (
        <>
          {currentScreen === 'home' && (
            <HomeScreen
              onNavigate={handleNavigate}
              onQuickAdd={() => setShowQuickAdd(true)}
            />
          )}
          {currentScreen === 'tasks' && (
            <AllTasksScreen onEditTask={handleEditTask} />
          )}
          {currentScreen === 'settings' && <SettingsScreen />}
        </>
      )}

      {!editTaskId && (
        <BottomNav currentScreen={currentScreen} onNavigate={handleNavigate} />
      )}

      <QuickAddModal
        isOpen={showQuickAdd}
        onClose={() => setShowQuickAdd(false)}
        onSubmit={handleQuickAdd}
        isLoading={isQuickAddLoading}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
