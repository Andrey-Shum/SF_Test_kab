import { render, screen } from '@testing-library/react';

import App from './App';

test('отображает заголовок канбан-доски', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: /awesome kanban board/i })
  ).toBeInTheDocument();
});
