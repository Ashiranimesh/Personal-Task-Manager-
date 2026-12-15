import TaskCard from '../components/TaskCard';
import type { Task } from '../types/task';

// Temporary data: in Week 3 this will come from public/data/tasks.json
const tasks: Task[] = [
  {
    id: '1', title: 'Finish React coursework',
    description: 'Complete all CRUD features and tests.',
    status: 'in-progress', priority: 'high', category: 'Study',
    dueDate: '2027-01-07', createdAt: '2026-12-01T09:00:00Z',
  },
  {
    id: '2', title: 'Buy groceries',
    description: 'Rice, vegetables, milk and eggs.',
    status: 'todo', priority: 'low', category: 'Personal',
    dueDate: '2026-12-18', createdAt: '2026-12-04T17:00:00Z',
  },
  {
    id: '3', title: 'Morning run',
    description: '5 km run around the park.',
    status: 'done', priority: 'medium', category: 'Health',
    dueDate: '2026-12-10', createdAt: '2026-12-03T06:15:00Z',
  },
];

function Tasks() {
  return (
    <section>
      <h1>My Tasks</h1>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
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