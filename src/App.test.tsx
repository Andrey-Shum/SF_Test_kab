import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import App from './App';

beforeEach(() => {
  window.localStorage.clear();
});

test('отображает заголовок и четыре колонки канбан-доски', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(
    screen.getByRole('heading', { name: /awesome kanban board/i })
  ).toBeInTheDocument();

  expect(screen.getByRole('heading', { name: 'Backlog' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Ready' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'In progress' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Finished' })).toBeInTheDocument();
});

test('добавляет задачу в Backlog и сохраняет её в localStorage', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole('button', { name: '+ Add card' }));
  fireEvent.change(screen.getByRole('textbox', { name: 'Название новой задачи' }), {
    target: { value: 'Проверка сохранения' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

  expect(screen.getByRole('link', { name: 'Проверка сохранения' })).toBeInTheDocument();

  const savedColumns = JSON.parse(
    window.localStorage.getItem('awesome-kanban-board') || '[]'
  );

  expect(savedColumns[0].tasks.some((task: { name: string }) => (
    task.name === 'Проверка сохранения'
  ))).toBe(true);
});

test('показывает счётчики активных и завершённых задач', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText('Active tasks: 1')).toBeInTheDocument();
  expect(screen.getByText('Finished tasks: 2')).toBeInTheDocument();
});
