import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { NewTask } from '../types/task';
import { validateTask } from '../utils/validation';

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
    return touched[name] && errors[name] ? <p id={`${name}-error`}>{errors[name]}</p> : null;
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
      <div>
        <label htmlFor="title">Title</label>
        <input type="text" {...fieldProps('title')} />
        {errorFor('title')}
      </div>
      <div>
        <label htmlFor="description">Description</label>
        <textarea {...fieldProps('description')} />
        {errorFor('description')}
      </div>
      <div>
        <label htmlFor="priority">Priority</label>
        <select {...fieldProps('priority')}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div>
        <label htmlFor="status">Status</label>
        <select {...fieldProps('status')}>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
      </div>
      <div>
        <label htmlFor="category">Category</label>
        <input type="text" {...fieldProps('category')} />
        {errorFor('category')}
      </div>
      <div>
        <label htmlFor="dueDate">Due date</label>
        <input type="date" {...fieldProps('dueDate')} />
        {errorFor('dueDate')}
      </div>

      {saveError && <p role="alert">{saveError}</p>}

      <button type="submit" disabled={isInvalid || isSaving}>
        {isSaving ? 'Saving…' : submitLabel}
      </button>
    </form>
  );
}

export default TaskForm;
