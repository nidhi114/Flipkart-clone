import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App'; // <-- fixed path

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/Flipkart/i); // for example, check logo text
  expect(linkElement).toBeInTheDocument();
});
