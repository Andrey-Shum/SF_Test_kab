import { ChangeEvent, useState } from 'react';
import { BoardColumn, Task } from '../types';
import TaskCard from './TaskCard';

interface ColumnProps {
  column: BoardColumn;
  availableTasks: Task[];
  onAddTask: (name: string) => void;
  onMoveTask: (taskId: string) => void;
}

const Column = ({ column, availableTasks, onAddTask, onMoveTask }: ColumnProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [taskName, setTaskName] = useState('');
  const [selectedTask, setSelectedTask] = useState('');

  const isBacklog = column.id === 'backlog';

  const handleSubmit = () => {
    const name = taskName.trim();
    if (!name) return;
    onAddTask(name);
    setTaskName('');
    setIsAdding(false);
  };

  const handleMove = (event: ChangeEvent<HTMLSelectElement>) => {
    const taskId = event.target.value;
    if (taskId) onMoveTask(taskId);
    setSelectedTask('');
    setIsAdding(false);
  };

  return (
    <section className="board-column">
      <h2 className="board-column__title">{column.title}</h2>

      <div className="board-column__tasks">
        {column.tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>

      {isAdding && isBacklog && (
        <div className="column-form">
          <input
            className="column-form__input"
            type="text"
            value={taskName}
            onChange={(event) => setTaskName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') handleSubmit();
            }}
            placeholder="Введите название задачи"
            aria-label="Название новой задачи"
            autoFocus
          />
        </div>
      )}

      {isAdding && !isBacklog && (
        <div className="column-form">
          <select
            className="column-form__select"
            value={selectedTask}
            onChange={handleMove}
            aria-label={`Задачи для списка ${column.title}`}
            autoFocus
          >
            <option value="">Выберите задачу...</option>
            {availableTasks.map((task) => (
              <option key={task.id} value={task.id}>{task.name}</option>
            ))}
          </select>
        </div>
      )}

      {isBacklog ? (
        <button
          className="add-card-button"
          type="button"
          onClick={() => {
            if (isAdding) handleSubmit();
            else setIsAdding(true);
          }}
        >
          {isAdding ? 'Submit' : '+ Add card'}
        </button>
      ) : (
        <button
          className="add-card-button"
          type="button"
          disabled={availableTasks.length === 0}
          onClick={() => setIsAdding(!isAdding)}
        >
          {isAdding ? 'Cancel' : '+ Add card'}
        </button>
      )}
    </section>
  );
};

export default Column;
