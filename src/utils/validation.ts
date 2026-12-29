import type { NewTask } from '../types/task';

export type TaskErrors = Partial<Record<keyof NewTask, string>>;

export function validateTask(values: NewTask, originalDueDate?: string): TaskErrors {
  const errors: TaskErrors = {};
  const title = values.title.trim();
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time

  if (title.length < 3 || title.length > 80) {
    errors.title = 'Title must be 3 to 80 characters';
  }
  if (values.description.length > 500) {
    errors.description = 'Description must be 500 characters or fewer';
  }
  if (values.category.trim() === '') {
    errors.category = 'Enter a category';
  }
  if (values.dueDate === '') {
    errors.dueDate = 'Choose a due date';
  } else if (values.dueDate < today && values.dueDate !== originalDueDate) {
    errors.dueDate = 'Due date cannot be in the past';
  }
  return errors;
}