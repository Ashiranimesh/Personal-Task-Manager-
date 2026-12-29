
import { create } from 'zustand';
import type { Task, NewTask } from '../types/task';

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../services/taskService';

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;

  fetchTasks: () => Promise<void>;
  addTask: (newTask: NewTask) => Promise<void>;
  editTask: (task: Task) => Promise<void>;
  removeTask: (id: number) => Promise<void>;
}

export const useTaskStore = create<TaskState>()((set) => ({
  // Initial state
  tasks: [],
  loading: false,
  error: null,

  // READ: Fetch all tasks
  fetchTasks: async () => {
    set({ loading: true, error: null });

    try {
      const tasks = await getTasks();
      set({ tasks });
    } catch (error) {
      set({ error: 'Failed to load tasks' });
    } finally {
      set({ loading: false });
    }
  },

  // CREATE: Add a new task
  addTask: async (newTask) => {
    try {
      const createdTask = await createTask(newTask);

      set((state) => ({
        tasks: [...state.tasks, createdTask],
        error: null,
      }));
    } catch (error) {
      set({ error: 'Failed to create task' });
    }
  },

  // UPDATE: Edit an existing task
  editTask: async (task) => {
    try {
      const updatedTask = await updateTask(task);

      set((state) => ({
        tasks: state.tasks.map((existingTask) =>
          existingTask.id === updatedTask.id
            ? updatedTask
            : existingTask
        ),
        error: null,
      }));
    } catch (error) {
      set({ error: 'Failed to update task' });
    }
  },

  // DELETE: Remove a task
  removeTask: async (id) => {
    try {
      const deletedId = await deleteTask(id);

      set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== deletedId),
        error: null,
      }));
    } catch (error) {
      set({ error: 'Failed to delete task' });
    }
  },
}));
