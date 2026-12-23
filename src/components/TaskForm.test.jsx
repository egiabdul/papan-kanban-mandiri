import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TaskForm from './TaskForm';

describe('TaskForm (Iterasi 1)', () => {
  it('menonaktifkan tombol Tambah saat judul kosong', () => {
    render(<TaskForm onAddTask={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Tambah' })).toBeDisabled();
  });

  it('menampilkan galat dan menonaktifkan tombol saat judul lebih dari 60 karakter', async () => {
    const user = userEvent.setup();
    render(<TaskForm onAddTask={vi.fn()} />);

    await user.type(screen.getByLabelText('Judul tugas'), 'a'.repeat(61));

    expect(screen.getByRole('alert')).toHaveTextContent('Judul tugas maksimal 60 karakter (61/60).');
    expect(screen.getByRole('button', { name: 'Tambah' })).toBeDisabled();
  });

  it('memanggil onAddTask dengan struktur data PRD lalu mengosongkan formulir', async () => {
    const user = userEvent.setup();
    const onAddTask = vi.fn();
    render(<TaskForm onAddTask={onAddTask} />);

    const input = screen.getByLabelText('Judul tugas');
    const select = screen.getByLabelText('Prioritas tugas');
    await user.type(input, '  Menyusun dokumen PRD proyek  ');
    await user.selectOptions(select, 'Tinggi');
    await user.click(screen.getByRole('button', { name: 'Tambah' }));

    expect(onAddTask).toHaveBeenCalledTimes(1);
    expect(onAddTask).toHaveBeenCalledWith({
      id: expect.any(Number),
      title: 'Menyusun dokumen PRD proyek',
      priority: 'Tinggi',
      completed: false,
    });
    expect(input).toHaveValue('');
    expect(select).toHaveValue('Sedang');
  });

  it('memiliki tiga pilihan prioritas Rendah, Sedang, dan Tinggi', () => {
    render(<TaskForm onAddTask={vi.fn()} />);
    const options = screen.getAllByRole('option').map((option) => option.value);
    expect(options).toEqual(['Rendah', 'Sedang', 'Tinggi']);
  });
});
