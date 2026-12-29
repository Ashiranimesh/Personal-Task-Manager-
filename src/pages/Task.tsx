
import { useEffect } from 'react';
import TaskCard from '../components/TaskCard';
import { useTaskStore } from '../store/taskStore';

function Tasks() {
  const tasks = useTaskStore((state) => state.tasks);
  const loading = useTaskStore((state) => state.loading);
  const hasLoaded = useTaskStore((state) => state.hasLoaded);
  const error = useTaskStore((state) => state.error);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

   if (error) return <p role="alert">Error: {error}</p>;
  if (loading || !hasLoaded) return <p role="status">Loading tasks…</p>;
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
