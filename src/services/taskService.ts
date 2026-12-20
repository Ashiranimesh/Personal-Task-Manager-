import type { Task, NewTask } from '../types/task';


const TASKS_URL = `${import.meta.env.BASE_URL}data/tasks.json`;
const DELAY_MS = 500;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getTasks(): Promise<Task[]> {
  await delay(DELAY_MS);
  const response = await fetch(TASKS_URL);
  if (!response.ok) {
    throw new Error(`Could not load tasks (status ${response.status})`);
  }
  return (await response.json()) as Task[];
}

export async function getTaskById(id: number): Promise<Task | undefined> {
  const tasks = await getTasks();
  return tasks.find((task) => task.id === id);
}


export async function createTask(newTask: NewTask): Promise<Task> {
  await delay(DELAY_MS);
  return { ...newTask, id: Date.now() };
}

export async function updateTask(task: Task): Promise<Task> {
  await delay(DELAY_MS);
  return task;
}

export async function deleteTask(id: number): Promise<number> {
  await delay(DELAY_MS);
  return id;
}