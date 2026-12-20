import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Task } from '../types/task';
import { getTaskById } from '../services/taskService';

function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const [task, setTask] = useState<Task | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getTaskById(Number(id))
      .then(setTask)
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : 'Something went wrong'),
      )
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) return <p role="status">Loading task…</p>;
  if (error) return <p role="alert">Error: {error}</p>;
  if (!task) return <p>Task not found. <Link to="/tasks">Back to tasks</Link></p>;

  return (
    <article>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <dl>
        <dt>Status</dt><dd>{task.status}</dd>
        <dt>Priority</dt><dd>{task.priority}</dd>
        <dt>Category</dt><dd>{task.category}</dd>
        <dt>Due</dt><dd>{task.dueDate}</dd>
      </dl>
      <Link to="/tasks">← Back to tasks</Link>
    </article>
  );
}

export default TaskDetail;