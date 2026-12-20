import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Priority } from '../types/task';

interface TaskCardProps {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
}

function TaskCard({ id, title, description, priority, dueDate }: TaskCardProps) {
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

      <Link to={`/tasks/${id}`}>View details</Link>
    </article>
  );
}

export default TaskCard;