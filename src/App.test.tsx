import { fireEvent, render, screen, within } from '@testing-library/react';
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

  const backlogColumn = screen.getByRole('heading', { name: 'Backlog' }).closest('section');
  if (!backlogColumn) throw new Error('Колонка Backlog не найдена');

  fireEvent.click(within(backlogColumn).getByRole('button', { name: '+ Add card' }));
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

test('перемещает задачу из Backlog в Ready', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  const readyColumn = screen.getByRole('heading', { name: 'Ready' }).closest('section');
  if (!readyColumn) throw new Error('Колонка Ready не найдена');

  fireEvent.click(within(readyColumn).getByRole('button', { name: '+ Add card' }));
  fireEvent.change(
    within(readyColumn).getByRole('combobox', { name: 'Задачи для списка Ready' }),
    { target: { value: 'task-1' } }
  );

  expect(within(readyColumn).getByRole('link', {
    name: 'Login page – performance issues',
  })).toBeInTheDocument();

  const savedColumns = JSON.parse(
    window.localStorage.getItem('awesome-kanban-board') || '[]'
  );
  expect(savedColumns[0].tasks).toHaveLength(0);
  expect(savedColumns[1].tasks.some((task: { id: string }) => (
    task.id === 'task-1'
  ))).toBe(true);
});

test('открывает страницу задачи и сохраняет изменённое описание', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole('link', {
    name: 'Login page – performance issues',
  }));

  const description = screen.getByRole('textbox', { name: 'Описание задачи' });
  fireEvent.change(description, { target: { value: 'Новое описание задачи' } });

  expect(description).toHaveValue('Новое описание задачи');

  const savedColumns = JSON.parse(
    window.localStorage.getItem('awesome-kanban-board') || '[]'
  );
  expect(savedColumns[0].tasks[0].description).toBe('Новое описание задачи');
});
