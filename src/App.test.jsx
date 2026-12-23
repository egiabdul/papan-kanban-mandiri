import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('App (fondasi Iterasi 1)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('menampilkan judul aplikasi dan satu contoh tugas bawaan', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Papan Kanban Tugas Mandiri' })).toBeInTheDocument();
    expect(screen.getByText('Total tugas tersimpan di localStorage: 1')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('kanban-mandiri-tasks'))).toHaveLength(1);
  });

  it('memuat tugas yang sudah tersimpan di localStorage', () => {
    localStorage.setItem(
      'kanban-mandiri-tasks',
      JSON.stringify([
        { id: 10, title: 'Tugas dari penyimpanan', priority: 'Rendah', completed: true },
        { id: 11, title: 'Tugas kedua', priority: 'Sedang', completed: false },
      ]),
    );

    render(<App />);

    expect(screen.getByText('Total tugas tersimpan di localStorage: 2')).toBeInTheDocument();
  });

  it('menambah tugas baru dan menyimpannya otomatis ke localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Judul tugas'), 'Belajar GitHub Flow');
    await user.selectOptions(screen.getByLabelText('Prioritas tugas'), 'Tinggi');
    await user.click(screen.getByRole('button', { name: 'Tambah' }));

    expect(screen.getByText('Total tugas tersimpan di localStorage: 2')).toBeInTheDocument();
    const saved = JSON.parse(localStorage.getItem('kanban-mandiri-tasks'));
    expect(saved).toHaveLength(2);
    expect(saved[1]).toMatchObject({
      title: 'Belajar GitHub Flow',
      priority: 'Tinggi',
      completed: false,
    });
    expect(Object.keys(saved[1]).sort()).toEqual(['completed', 'id', 'priority', 'title']);
  });

  it('kembali ke contoh bawaan saat isi localStorage rusak', () => {
    localStorage.setItem('kanban-mandiri-tasks', '{bukan-json');
    render(<App />);
    expect(screen.getByText('Total tugas tersimpan di localStorage: 1')).toBeInTheDocument();
  });
});
