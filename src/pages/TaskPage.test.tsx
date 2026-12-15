import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import TaskPage from './TaskPage';
import { BoardColumn } from '../types';

const columns: BoardColumn[] = [
  {
    id: 'backlog',
    title: 'Backlog',
    tasks: [
      { id: 'task-1', name: 'Задача без описания', description: '' },
    ],
  },
  { id: 'ready', title: 'Ready', tasks: [] },
  { id: 'in-progress', title: 'In progress', tasks: [] },
  { id: 'finished', title: 'Finished', tasks: [] },
];

test('показывает сообщение, если у задачи нет описания', () => {
  render(
    <MemoryRouter initialEntries={['/tasks/task-1']}>
      <Routes>
        <Route
          path="/tasks/:id"
          element={<TaskPage columns={columns} onUpdateDescription={jest.fn()} />}
        />
      </Routes>
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: 'Задача без описания' })).toBeInTheDocument();
  expect(screen.getByText('This task has no description')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Вернуться на главную' })).toHaveAttribute('href', '/');
});

test('показывает сообщение, если задача не найдена', () => {
  render(
    <MemoryRouter initialEntries={['/tasks/unknown']}>
      <Routes>
        <Route
          path="/tasks/:id"
          element={<TaskPage columns={columns} onUpdateDescription={jest.fn()} />}
        />
      </Routes>
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: 'Задача не найдена' })).toBeInTheDocument();
});
