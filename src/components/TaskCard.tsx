import { Link } from 'react-router-dom';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
}

const TaskCard = ({ task }: TaskCardProps) => (
  <article className="task-card">
    <Link className="task-card__link" to={`/tasks/${task.id}`}>
      {task.name}
    </Link>
  </article>
);

export default TaskCard;
