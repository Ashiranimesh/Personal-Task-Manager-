import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { NewTask } from '../types/task';
import { validateTask } from '../utils/validation';
import Button from './Button';
import FormField from './FormField';
import StatusMessage from './StatusMessage';

interface TaskFormProps {
  initialValues: NewTask;
  originalDueDate?: string;
  submitLabel: string;
  onSubmit: (values: NewTask) => Promise<void>;
}

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

function TaskForm({ initialValues, originalDueDate, submitLabel, onSubmit }: TaskFormProps) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState<Partial<Record<keyof NewTask, boolean>>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const errors = validateTask(values, originalDueDate);
  const isInvalid = Object.keys(errors).length > 0;

  function fieldProps(name: keyof NewTask) {
    const showError = touched[name] && errors[name];
    return {
      id: name,
      name,
      value: values[name],
      onChange: (e: ChangeEvent<FieldElement>) =>
        setValues({ ...values, [name]: e.target.value }),
      onBlur: () => setTouched((current) => ({ ...current, [name]: true })),
      'aria-invalid': Boolean(showError),
      'aria-describedby': showError ? `${name}-error` : undefined,
    };
  }

  function errorFor(name: keyof NewTask) {
    return touched[name] ? errors[name] : undefined;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isInvalid) return;
    setIsSaving(true);
    setSaveError(null);
    try {
      await onSubmit({ ...values, title: values.title.trim(), category: values.category.trim() });
    } catch {
      setSaveError('Could not save the task. Please try again.');
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormField id="title" label="Title" error={errorFor('title')}>
        <input type="text" {...fieldProps('title')} />
      </FormField>
      <FormField id="description" label="Description" error={errorFor('description')}>
        <textarea {...fieldProps('description')} />
      </FormField>
      <FormField id="priority" label="Priority">
        <select {...fieldProps('priority')}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </FormField>
      <FormField id="status" label="Status">
        <select {...fieldProps('status')}>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
      </FormField>
      <FormField id="category" label="Category" error={errorFor('category')}>
        <input type="text" {...fieldProps('category')} />
      </FormField>
      <FormField id="dueDate" label="Due date" error={errorFor('dueDate')}>
        <input type="date" {...fieldProps('dueDate')} />
      </FormField>

      {saveError && <StatusMessage type="error">{saveError}</StatusMessage>}

      <Button type="submit" disabled={isInvalid || isSaving}>
        {isSaving ? 'Saving…' : submitLabel}
      </Button>
    </form>
  );
}

export default TaskForm;