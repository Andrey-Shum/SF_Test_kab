import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import BoardPage from './pages/BoardPage';
import TaskPage from './pages/TaskPage';
import { initialColumns } from './data/initialData';
import { BoardColumn } from './types';

const STORAGE_KEY = 'awesome-kanban-board';

const App = () => {
  const [columns, setColumns] = useState<BoardColumn[]>(() => {
    const savedColumns = localStorage.getItem(STORAGE_KEY);
    if (!savedColumns) return initialColumns;

    try {
      return JSON.parse(savedColumns) as BoardColumn[];
    } catch {
      return initialColumns;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
  }, [columns]);

  const addTask = (name: string) => {
    const newTask = { id: Date.now().toString(), name, description: '' };

    setColumns((currentColumns) =>
      currentColumns.map((column) =>
        column.id === 'backlog'
          ? { ...column, tasks: [...column.tasks, newTask] }
          : column
      )
    );
  };

  const moveTask = (fromColumnId: string, toColumnId: string, taskId: string) => {
    setColumns((currentColumns) => {
      const sourceColumn = currentColumns.find((column) => column.id === fromColumnId);
      const task = sourceColumn?.tasks.find((item) => item.id === taskId);
      if (!task) return currentColumns;

      return currentColumns.map((column) => {
        if (column.id === fromColumnId) {
          return { ...column, tasks: column.tasks.filter((item) => item.id !== taskId) };
        }
        if (column.id === toColumnId) {
          return { ...column, tasks: [...column.tasks, task] };
        }
        return column;
      });
    });
  };

  const updateDescription = (taskId: string, description: string) => {
    setColumns((currentColumns) =>
      currentColumns.map((column) => ({
        ...column,
        tasks: column.tasks.map((task) =>
          task.id === taskId ? { ...task, description } : task
        ),
      }))
    );
  };

  const activeTasks = columns.find((column) => column.id === 'backlog')?.tasks.length || 0;
  const finishedTasks = columns.find((column) => column.id === 'finished')?.tasks.length || 0;

  return (
    <div className="app">
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <BoardPage
              columns={columns}
              onAddTask={addTask}
              onMoveTask={moveTask}
            />
          }
        />
        <Route
          path="/tasks/:id"
          element={
            <TaskPage
              columns={columns}
              onUpdateDescription={updateDescription}
            />
          }
        />
      </Routes>
      <Footer activeTasks={activeTasks} finishedTasks={finishedTasks} />
    </div>
  );
};

export default App;
