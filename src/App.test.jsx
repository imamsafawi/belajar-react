import { expect, test } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('menampilkan judul dan semua materi', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /belajar react dari nol/i })).toBeInTheDocument();
  for (const judul of ['Komponen', 'Props', 'State', 'Event', 'List & Key']) {
    expect(screen.getByRole('heading', { level: 2, name: judul })).toBeInTheDocument();
  }
});

test('demo penghitung bertambah saat diklik', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: '+1' }));
  expect(screen.getByTestId('angka')).toHaveTextContent('1');
});

test('kuis menghitung skor', () => {
  render(<App />);
  const benar = ['JSX (tampilan)', 'useState', 'Lewat props', 'onClick', 'key'];
  benar.forEach((p) => fireEvent.click(screen.getByLabelText(p)));
  fireEvent.click(screen.getByRole('button', { name: /periksa jawaban/i }));
  expect(screen.getByText(/skor kamu/i)).toHaveTextContent('5 dari 5');
});
