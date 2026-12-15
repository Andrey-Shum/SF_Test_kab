import { BoardColumn } from '../types';

export const initialColumns: BoardColumn[] = [
  {
    id: 'backlog',
    title: 'Backlog',
    tasks: [
      {
        id: 'task-1',
        name: 'Login page – performance issues',
        description: 'Improve the loading speed of the login page.',
      },
    ],
  },
  {
    id: 'ready',
    title: 'Ready',
    tasks: [
      {
        id: 'task-2',
        name: 'Shop page – performance issues',
        description: 'Optimize the shop page performance.',
      },
      {
        id: 'task-3',
        name: 'Checkout bugfix',
        description: 'Fix the checkout form validation.',
      },
      {
        id: 'task-4',
        name: 'Shop bug1',
        description: '',
      },
    ],
  },
  {
    id: 'in-progress',
    title: 'In progress',
    tasks: [
      {
        id: 'task-5',
        name: 'User page – performance issues',
        description: 'Check and improve the user page.',
      },
      {
        id: 'task-6',
        name: 'Auth bugfix',
        description: '',
      },
    ],
  },
  {
    id: 'finished',
    title: 'Finished',
    tasks: [
      {
        id: 'task-7',
        name: 'Main page – performance issues',
        description: 'The main page performance improvements are complete.',
      },
      {
        id: 'task-8',
        name: 'Main page bugfix',
        description: 'Fixed the main page bugs.',
      },
    ],
  },
];
