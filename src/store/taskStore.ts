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
  hasLoaded: boolean;
  error: string | null;

  fetchTasks: () => Promise<void>;
  addTask: (newTask: NewTask) => Promise<void>;
  editTask: (task: Task) => Promise<void>;
  removeTask: (id: number) => Promise<void>;
}

export const useTaskStore = create<TaskState>()((set, get) => ({
  // Initial state
  tasks: [],
  loading: false,
  hasLoaded: false,
  error: null,

  // READ: Fetch all tasks
  fetchTasks: async () => {
    // Load the JSON once, so later visits don't overwrite CRUD changes
    if (get().hasLoaded || get().loading) return;
    set({ loading: true, error: null });

    try {
      const tasks = await getTasks();
      set({ tasks, hasLoaded: true });
    } catch {
      set({ error: 'Failed to load tasks' });
    } finally {
      set({ loading: false });
    }
  },

  // Create, update and delete let errors reach the component that called them
  addTask: async (newTask) => {
    const createdTask = await createTask(newTask);
    set((state) => ({ tasks: [...state.tasks, createdTask] }));
  },

  editTask: async (task) => {
    const updatedTask = await updateTask(task);
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)),
    }));
  },

  removeTask: async (id) => {
    const deletedId = await deleteTask(id);
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== deletedId) }));
  },
}));