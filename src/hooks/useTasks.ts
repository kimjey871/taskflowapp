import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Task, Priority } from '../lib/database.types';
import { useAuth } from '../contexts/AuthContext';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchTasks = async () => {
    if (!user) {
      setTasks([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setTasks(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();

    const channel = supabase
      .channel('tasks_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tasks',
        },
        () => {
          fetchTasks();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const addTask = async (
    title: string,
    description: string,
    priority: Priority,
    dueDate: Date | null
  ) => {
    if (!user) throw new Error('User not authenticated');

    const { error: insertError } = await supabase.from('tasks').insert({
      user_id: user.id,
      title,
      description,
      priority,
      due_date: dueDate?.toISOString() || null,
    });

    if (insertError) throw insertError;
  };

  const updateTask = async (
    id: string,
    updates: {
      title?: string;
      description?: string;
      priority?: Priority;
      due_date?: string | null;
      is_completed?: boolean;
    }
  ) => {
    const { error: updateError } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id);

    if (updateError) throw updateError;
  };

  const toggleTaskComplete = async (id: string, currentStatus: boolean) => {
    await updateTask(id, { is_completed: !currentStatus });
  };

  const deleteTask = async (id: string) => {
    const { error: deleteError } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (deleteError) throw deleteError;
  };

  const getTaskById = (id: string): Task | undefined => {
    return tasks.find((task) => task.id === id);
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.is_completed).length,
    pending: tasks.filter((t) => !t.is_completed).length,
  };

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    toggleTaskComplete,
    deleteTask,
    getTaskById,
    stats,
    refetch: fetchTasks,
  };
}
