// src/components/TaskList.jsx (Iterasi 2 + Iterasi 3: Filter & Pencarian)
import { useState } from 'react';

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    const cocokStatus =
      filter === 'Aktif' ? !task.completed : filter === 'Selesai' ? task.completed : true;
    const cocokPencarian =
      normalizedQuery === '' || task.title.toLowerCase().includes(normalizedQuery);
    return cocokStatus && cocokPencarian;
  });
  const completedCount = tasks.filter((t) => t.completed).length;
  const adaKataKunci = normalizedQuery !== '';

  return (
    <div>
      <div className="baris baris-pencarian">
        <input
          className="input input-cari"
          type="search"
          placeholder="Cari judul tugas..."
          aria-label="Cari tugas"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery.trim() !== '' && (
          <button
            type="button"
            className="tombol tombol-filter tombol-bersihkan"
            onClick={() => setSearchQuery('')}
          >
            Bersihkan
          </button>
        )}
      </div>
      <div className="baris" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="baris">
          {['Semua', 'Aktif', 'Selesai'].map((status) => (
            <button
              key={status}
              type="button"
              className={`tombol tombol-filter ${filter === status ? 'aktif' : ''}`}
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <span style={{ fontSize: '13px', color: '#4B5563' }}>
          {completedCount} dari {tasks.length} selesai
        </span>
      </div>
      {filteredTasks.length === 0 ? (
        <p className="kosong">
          {adaKataKunci
            ? `Tidak ada tugas yang cocok dengan pencarian "${searchQuery.trim()}".`
            : 'Tidak ada tugas pada kategori ini.'}
        </p>
      ) : (
        <ul className="daftar-tugas">
          {filteredTasks.map((task) => (
            <li key={task.id} className="item-tugas">
              <input
                type="checkbox"
                checked={task.completed}
                aria-label={`Tandai selesai: ${task.title}`}
                onChange={() => onToggleTask(task.id)}
              />
              <span className={`judul-tugas ${task.completed ? 'selesai' : ''}`}>
                {task.title}
              </span>
              <span className={`badge badge-${task.priority}`}>{task.priority}</span>
              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteTask(task.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
