import { fireEvent, render, screen } from '@testing-library/react';

import Header from './Header';

test('открывает и закрывает меню пользователя', () => {
  render(<Header />);

  const toggle = screen.getByRole('button', { name: 'Открыть меню пользователя' });

  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByText('Profile')).not.toBeInTheDocument();

  fireEvent.click(toggle);

  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText('Profile')).toBeInTheDocument();
  expect(screen.getByText('Log Out')).toBeInTheDocument();

  fireEvent.click(toggle);

  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByText('Profile')).not.toBeInTheDocument();
});
