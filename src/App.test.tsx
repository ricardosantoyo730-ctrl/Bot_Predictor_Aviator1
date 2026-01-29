import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders welcome message', () => {
  render(<App />);
  const linkElement = screen.getByText(/Bienvenido al Panel de Señales/i);
  expect(linkElement).toBeInTheDocument();
});
