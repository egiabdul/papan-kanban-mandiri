import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TaskList from './TaskList';

const tugasContoh = [
  { id: 1, title: 'Menulis PRD', priority: 'Tinggi', completed: false },
  { id: 2, title: 'Rapikan CSS', priority: 'Sedang', completed: true },
  { id: 3, title: 'Push ke GitHub', priority: 'Rendah', completed: false },
];

describe('TaskList (Iterasi 2)', () => {
  it('menampilkan seluruh tugas, badge prioritas, dan ringkasan jumlah selesai', () => {
    render(
      <TaskList tasks={tugasContoh} onToggleTask={vi.fn()} onDeleteTask={vi.fn()} />,
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByText('1 dari 3 selesai')).toBeInTheDocument();
    expect(screen.getByText('Menulis PRD')).toBeInTheDocument();
    expect(screen.getByText('Tinggi')).toHaveClass('badge', 'badge-Tinggi');
    expect(screen.getByText('Sedang')).toHaveClass('badge', 'badge-Sedang');
    expect(screen.getByText('Rendah')).toHaveClass('badge', 'badge-Rendah');
    expect(screen.getByText('Rapikan CSS')).toHaveClass('judul-tugas', 'selesai');
    expect(screen.getByText('Menulis PRD')).not.toHaveClass('selesai');
  });

  it('memfilter tugas Aktif dan Selesai lalu menandai tombol filter aktif', async () => {
    const user = userEvent.setup();
    render(
      <TaskList tasks={tugasContoh} onToggleTask={vi.fn()} onDeleteTask={vi.fn()} />,
    );

    const tombolAktif = screen.getByRole('button', { name: 'Aktif' });
    const tombolSelesai = screen.getByRole('button', { name: 'Selesai' });
    const tombolSemua = screen.getByRole('button', { name: 'Semua' });

    expect(tombolSemua).toHaveClass('aktif');

    await user.click(tombolAktif);
    expect(tombolAktif).toHaveClass('aktif');
    expect(screen.queryByText('Rapikan CSS')).not.toBeInTheDocument();
    expect(screen.getByText('Menulis PRD')).toBeInTheDocument();
    expect(screen.getByText('Push ke GitHub')).toBeInTheDocument();

    await user.click(tombolSelesai);
    expect(screen.getByText('Rapikan CSS')).toBeInTheDocument();
    expect(screen.queryByText('Menulis PRD')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(1);

    await user.click(tombolSemua);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('menampilkan pesan kosong saat hasil filter tidak berisi tugas', async () => {
    const user = userEvent.setup();
    render(
      <TaskList
        tasks={[{ id: 1, title: 'Belum selesai', priority: 'Rendah', completed: false }]}
        onToggleTask={vi.fn()}
        onDeleteTask={vi.fn()}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Selesai' }));
    expect(screen.getByText('Tidak ada tugas pada kategori ini.')).toHaveClass('kosong');
  });

  it('menampilkan pesan kosong saat daftar tugas kosong', () => {
    render(<TaskList tasks={[]} onToggleTask={vi.fn()} onDeleteTask={vi.fn()} />);
    expect(screen.getByText('Tidak ada tugas pada kategori ini.')).toBeInTheDocument();
    expect(screen.getByText('0 dari 0 selesai')).toBeInTheDocument();
  });

  it('memanggil onToggleTask dan onDeleteTask dengan id yang benar', async () => {
    const user = userEvent.setup();
    const onToggleTask = vi.fn();
    const onDeleteTask = vi.fn();
    render(
      <TaskList tasks={tugasContoh} onToggleTask={onToggleTask} onDeleteTask={onDeleteTask} />,
    );

    await user.click(screen.getByRole('checkbox', { name: 'Tandai selesai: Menulis PRD' }));
    expect(onToggleTask).toHaveBeenCalledWith(1);

    const barisKedua = screen.getAllByRole('listitem')[1];
    await user.click(within(barisKedua).getByRole('button', { name: 'Hapus' }));
    expect(onDeleteTask).toHaveBeenCalledWith(2);
  });
});
