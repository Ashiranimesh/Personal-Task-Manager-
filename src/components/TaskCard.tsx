import { useState } from 'react';

interface TaskCardProps {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
}

function TaskCard({ title, description, priority, dueDate }: TaskCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <article className="task-card">
      <h2>{title}</h2>
      <p><strong>Priority:</strong> {priority}</p>
      <p><strong>Due:</strong> {dueDate}</p>

      <button
        type="button"
        onClick={() => setShowDetails(!showDetails)}
        aria-expanded={showDetails}
      >
        {showDetails ? 'Hide details' : 'Show details'}
      </button>

      {showDetails && <p>{description}</p>}
    </article>
  );
}

export default TaskCard;