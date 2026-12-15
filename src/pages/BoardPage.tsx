import { BoardColumn, Task } from '../types';
import Column from '../components/Column';

interface BoardPageProps {
  columns: BoardColumn[];
  onAddTask: (name: string) => void;
  onMoveTask: (fromColumnId: string, toColumnId: string, taskId: string) => void;
}

const BoardPage = ({ columns, onAddTask, onMoveTask }: BoardPageProps) => {
  const handleMove = (toColumnId: string, taskId: string) => {
    const targetIndex = columns.findIndex((column) => column.id === toColumnId);
    const sourceColumn = columns[targetIndex - 1];
    if (sourceColumn) onMoveTask(sourceColumn.id, toColumnId, taskId);
  };

  return (
    <main className="board-main">
      <div className="board">
        {columns.map((column) => {
          const index = columns.findIndex((item) => item.id === column.id);
          const availableTasks: Task[] = index > 0 ? columns[index - 1].tasks : [];

          return (
            <Column
              key={column.id}
              column={column}
              availableTasks={availableTasks}
              onAddTask={onAddTask}
              onMoveTask={(taskId) => handleMove(column.id, taskId)}
            />
          );
        })}
      </div>
    </main>
  );
};

export default BoardPage;
