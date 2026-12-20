import { useEffect, useState } from 'react';
import TaskCard from '../components/TaskCard';
import type { Task } from '../types/task';
import { getTasks } from '../services/taskService';

function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : 'Something went wrong'),
      )
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <p role="status">Loading tasks…</p>;
  if (error) return <p role="alert">Error: {error}</p>;
  if (tasks.length === 0) return <p>No tasks yet.</p>;

  return (
    <section>
      <h1>My Tasks</h1>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          description={task.description}
          priority={task.priority}
          dueDate={task.dueDate}
        />
      ))}
    </section>
  );
}

export default Tasks;