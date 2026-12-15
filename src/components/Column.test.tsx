import { fireEvent, render, screen } from '@testing-library/react';

import Column from './Column';
import { BoardColumn, Task } from '../types';

const backlogColumn: BoardColumn = {
  id: 'backlog',
  title: 'Backlog',
  tasks: [],
};

const availableTasks: Task[] = [
  { id: 'task-1', name: 'Test task', description: '' },
];

test('не добавляет задачу с пустым названием', () => {
  const onAddTask = jest.fn();

  render(
    <Column
      column={backlogColumn}
      availableTasks={[]}
      onAddTask={onAddTask}
      onMoveTask={jest.fn()}
    />
  );

  fireEvent.click(screen.getByRole('button', { name: '+ Add card' }));
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

  expect(onAddTask).not.toHaveBeenCalled();
});

test('передаёт название новой задачи после нажатия Submit', () => {
  const onAddTask = jest.fn();

  render(
    <Column
      column={backlogColumn}
      availableTasks={[]}
      onAddTask={onAddTask}
      onMoveTask={jest.fn()}
    />
  );

  fireEvent.click(screen.getByRole('button', { name: '+ Add card' }));
  fireEvent.change(screen.getByRole('textbox', { name: 'Название новой задачи' }), {
    target: { value: 'Новая задача' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

  expect(onAddTask).toHaveBeenCalledWith('Новая задача');
});

test('отключает добавление, если предыдущий список пуст', () => {
  const readyColumn: BoardColumn = {
    id: 'ready',
    title: 'Ready',
    tasks: [],
  };

  render(
    <Column
      column={readyColumn}
      availableTasks={[]}
      onAddTask={jest.fn()}
      onMoveTask={jest.fn()}
    />
  );

  expect(screen.getByRole('button', { name: '+ Add card' })).toBeDisabled();
});

test('перемещает выбранную задачу из предыдущего списка', () => {
  const readyColumn: BoardColumn = {
    id: 'ready',
    title: 'Ready',
    tasks: [],
  };
  const onMoveTask = jest.fn();

  render(
    <Column
      column={readyColumn}
      availableTasks={availableTasks}
      onAddTask={jest.fn()}
      onMoveTask={onMoveTask}
    />
  );

  fireEvent.click(screen.getByRole('button', { name: '+ Add card' }));
  fireEvent.change(screen.getByRole('combobox', { name: 'Задачи для списка Ready' }), {
    target: { value: 'task-1' },
  });

  expect(onMoveTask).toHaveBeenCalledWith('task-1');
});
