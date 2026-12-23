import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('App (integrasi TaskForm + TaskList)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('menampilkan judul aplikasi, contoh tugas bawaan, dan ringkasan selesai', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Papan Kanban Tugas Mandiri' })).toBeInTheDocument();
    expect(screen.getByText('Contoh Tugas Awal dari PRD')).toBeInTheDocument();
    expect(screen.getByText('0 dari 1 selesai')).toBeInTheDocument();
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

    expect(screen.getByText('Tugas dari penyimpanan')).toBeInTheDocument();
    expect(screen.getByText('1 dari 2 selesai')).toBeInTheDocument();
  });

  it('menambah tugas baru, menampilkannya, dan menyimpan otomatis ke localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Judul tugas'), 'Belajar GitHub Flow');
    await user.selectOptions(screen.getByLabelText('Prioritas tugas'), 'Tinggi');
    await user.click(screen.getByRole('button', { name: 'Tambah' }));

    expect(screen.getByText('Belajar GitHub Flow')).toBeInTheDocument();
    expect(screen.getByText('0 dari 2 selesai')).toBeInTheDocument();
    const saved = JSON.parse(localStorage.getItem('kanban-mandiri-tasks'));
    expect(saved).toHaveLength(2);
    expect(saved[1]).toMatchObject({
      title: 'Belajar GitHub Flow',
      priority: 'Tinggi',
      completed: false,
    });
    expect(Object.keys(saved[1]).sort()).toEqual(['completed', 'id', 'priority', 'title']);
  });

  it('menandai tugas selesai, memperbarui ringkasan, dan menyimpannya', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('checkbox', { name: 'Tandai selesai: Contoh Tugas Awal dari PRD' }));

    expect(screen.getByText('1 dari 1 selesai')).toBeInTheDocument();
    expect(screen.getByText('Contoh Tugas Awal dari PRD')).toHaveClass('selesai');
    expect(JSON.parse(localStorage.getItem('kanban-mandiri-tasks'))[0].completed).toBe(true);

    await user.click(screen.getByRole('button', { name: 'Aktif' }));
    expect(screen.getByText('Tidak ada tugas pada kategori ini.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Selesai' }));
    expect(screen.getByText('Contoh Tugas Awal dari PRD')).toBeInTheDocument();
  });

  it('menghapus tugas dan memperbarui localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Hapus' }));

    expect(screen.getByText('0 dari 0 selesai')).toBeInTheDocument();
    expect(screen.getByText('Tidak ada tugas pada kategori ini.')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('kanban-mandiri-tasks'))).toEqual([]);
  });

  it('pencarian bekerja bersama filter dan aksi checklist pada state App', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Judul tugas'), 'Belajar GitHub Flow');
    await user.click(screen.getByRole('button', { name: 'Tambah' }));

    const inputCari = screen.getByRole('searchbox', { name: 'Cari tugas' });
    await user.type(inputCari, 'github');
    expect(screen.getByText('Belajar GitHub Flow')).toBeInTheDocument();
    expect(screen.queryByText('Contoh Tugas Awal dari PRD')).not.toBeInTheDocument();
    expect(screen.getByText('0 dari 2 selesai')).toBeInTheDocument();

    await user.click(screen.getByRole('checkbox', { name: 'Tandai selesai: Belajar GitHub Flow' }));
    expect(screen.getByText('1 dari 2 selesai')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Aktif' }));
    expect(screen.getByText('Tidak ada tugas yang cocok dengan pencarian "github".')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Selesai' }));
    expect(screen.getByText('Belajar GitHub Flow')).toHaveClass('selesai');
    const saved = JSON.parse(localStorage.getItem('kanban-mandiri-tasks'));
    expect(saved.find((t) => t.title === 'Belajar GitHub Flow').completed).toBe(true);
  });

  it('kembali ke contoh bawaan saat isi localStorage rusak', () => {
    localStorage.setItem('kanban-mandiri-tasks', '{bukan-json');
    render(<App />);
    expect(screen.getByText('0 dari 1 selesai')).toBeInTheDocument();
  });
});
