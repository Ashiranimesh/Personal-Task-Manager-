import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTaskStore } from '../store/taskStore';

function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const task = useTaskStore((state) => state.tasks.find((t) => t.id === Number(id)));
  const hasLoaded = useTaskStore((state) => state.hasLoaded);
  const error = useTaskStore((state) => state.error);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);

  const removeTask = useTaskStore((state) => state.removeTask);
  const navigate = useNavigate();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function handleDelete(taskId: number) {
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await removeTask(taskId);
      navigate('/tasks');
    } catch {
      setDeleteError('Could not delete the task. Please try again.');
      setIsDeleting(false);
    }
  }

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
      <Link to={`/tasks/${task.id}/edit`}>Edit task</Link>

      {isConfirming ? (
        <div role="group" aria-labelledby="confirm-delete">
          <p id="confirm-delete">Delete “{task.title}”? This cannot be undone.</p>
          <button type="button" autoFocus onClick={() => setIsConfirming(false)} disabled={isDeleting}>
            Cancel
          </button>
          <button type="button" onClick={() => handleDelete(task.id)} disabled={isDeleting}>
            {isDeleting ? 'Deleting…' : 'Yes, delete'}
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setIsConfirming(true)}>Delete task</button>
      )}
      {deleteError && <p role="alert">{deleteError}</p>}

      <Link to="/tasks">← Back to tasks</Link>
    </article>
  );
}

export default TaskDetail;