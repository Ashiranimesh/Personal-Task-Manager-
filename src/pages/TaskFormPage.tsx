import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusMessage from '../components/StatusMessage';
import TaskForm from '../components/TaskForm';
import { useTaskStore } from '../store/taskStore';
import type { NewTask } from '../types/task';

const emptyTask: NewTask = {
  title: '',
  description: '',
  priority: 'medium',
  status: 'todo',
  category: '',
  dueDate: '',
};

function TaskFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const task = useTaskStore((state) => state.tasks.find((t) => t.id === Number(id)));
  const hasLoaded = useTaskStore((state) => state.hasLoaded);
  const error = useTaskStore((state) => state.error);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const addTask = useTaskStore((state) => state.addTask);
  const editTask = useTaskStore((state) => state.editTask);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  if (error) return <StatusMessage type="error">Error: {error}</StatusMessage>;
  if (!hasLoaded) return <StatusMessage>Loading…</StatusMessage>;
  if (id && !task) return <p>Task not found. <Link to="/tasks">Back to tasks</Link></p>;

  async function handleSubmit(values: NewTask) {
    if (task) {
      await editTask({ ...values, id: task.id });
    } else {
      await addTask(values);
    }
    navigate('/tasks');
  }

  return (
    <section>
      <h1>{task ? 'Edit task' : 'New task'}</h1>
      <TaskForm
        key={id ?? 'new'}
        initialValues={task ?? emptyTask}
        originalDueDate={task?.dueDate}
        submitLabel={task ? 'Save changes' : 'Create task'}
        onSubmit={handleSubmit}
      />
      <Link to="/tasks">Cancel</Link>
    </section>
  );
}

export default TaskFormPage;