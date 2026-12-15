import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BoardColumn } from '../types';

interface TaskPageProps {
  columns: BoardColumn[];
  onUpdateDescription: (taskId: string, description: string) => void;
}

const TaskPage = ({ columns, onUpdateDescription }: TaskPageProps) => {
  const { id } = useParams<{ id: string }>();
  const task = columns.flatMap((column) => column.tasks).find((item) => item.id === id);
  const [description, setDescription] = useState(task?.description || '');

  useEffect(() => {
    setDescription(task?.description || '');
  }, [task?.id, task?.description]);

  if (!task) {
    return (
      <main className="task-page">
        <section className="task-details">
          <Link className="task-details__close" to="/" aria-label="Вернуться на главную">×</Link>
          <h2>Задача не найдена</h2>
          <Link to="/">Вернуться к доске</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="task-page">
      <section className="task-details">
        <Link className="task-details__close" to="/" aria-label="Вернуться на главную">×</Link>
        <h2 className="task-details__title">{task.name}</h2>
        <label className="task-details__label" htmlFor="task-description">Описание задачи</label>
        <textarea
          className="task-details__description"
          id="task-description"
          value={description}
          onChange={(event) => {
            setDescription(event.target.value);
            onUpdateDescription(task.id, event.target.value);
          }}
          placeholder="This task has no description"
        />
        {!description.trim() && (
          <p className="task-details__placeholder">This task has no description</p>
        )}
      </section>
    </main>
  );
};

export default TaskPage;
