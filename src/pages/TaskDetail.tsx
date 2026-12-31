import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTaskStore } from '../store/taskStore';
import Button from '../components/Button';
import StatusMessage from '../components/StatusMessage';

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

  if (error) return <StatusMessage type="error">Error: {error}</StatusMessage>;
  if (!hasLoaded) return <StatusMessage>Loading task…</StatusMessage>;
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
          <Button variant="secondary" autoFocus onClick={() => setIsConfirming(false)} disabled={isDeleting}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => handleDelete(task.id)} disabled={isDeleting}>
            {isDeleting ? 'Deleting…' : 'Yes, delete'}
          </Button>
        </div>
      ) : (
        <Button variant="danger" onClick={() => setIsConfirming(true)}>Delete task</Button>
      )}
      {deleteError && <StatusMessage type="error">{deleteError}</StatusMessage>}

      <Link to="/tasks">← Back to tasks</Link>
    </article>
  );
}

export default TaskDetail;