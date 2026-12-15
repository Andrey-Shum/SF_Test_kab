import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import App from './App';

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

test('показывает счётчики активных и завершённых задач', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText('Active tasks: 1')).toBeInTheDocument();
  expect(screen.getByText('Finished tasks: 2')).toBeInTheDocument();
});
