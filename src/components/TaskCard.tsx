interface TaskCardProps {
  title: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
}

function TaskCard({ title, priority, dueDate }: TaskCardProps) {
  return (
    <article className="task-card">
      <h2>{title}</h2>
      <p><strong>Priority:</strong> {priority}</p>
      <p><strong>Due:</strong> {dueDate}</p>
    </article>
  );
}

export default TaskCard;