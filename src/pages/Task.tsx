import { useEffect } from 'react';
import { Link } from 'react-router-dom';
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

  return (
    <section>
      <h1>My Tasks</h1>
      <p>Changes are not saved permanently and will be lost if you refresh the page.</p>
      <Link to="/tasks/new">Add new task</Link>
      {tasks.length === 0 && <p>No tasks yet.</p>}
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