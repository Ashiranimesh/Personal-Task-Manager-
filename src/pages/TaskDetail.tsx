import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTaskStore } from '../store/taskStore';

function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const task = useTaskStore((state) => state.tasks.find((t) => t.id === Number(id)));
  const hasLoaded = useTaskStore((state) => state.hasLoaded);
  const error = useTaskStore((state) => state.error);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  if (error) return <p role="alert">Error: {error}</p>;
  if (!hasLoaded) return <p role="status">Loading task…</p>;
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