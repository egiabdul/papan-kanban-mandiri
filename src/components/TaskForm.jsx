// src/components/TaskForm.jsx (Hasil Vibe Coding Terverifikasi)
import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Sedang');
  const terlaluPanjang = title.length > 60;
  const tidakValid = title.trim() === '' || terlaluPanjang;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tidakValid) return;
    onAddTask({
      id: Date.now(),
      title: title.trim(),
      priority,
      completed: false,
    });
    setTitle('');
    setPriority('Sedang');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris">
        <input
          className="input"
          type="text"
          placeholder="Tulis tugas baru (maks. 60 karakter)..."
          aria-label="Judul tugas"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select
          className="select"
          aria-label="Prioritas tugas"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Rendah">Rendah</option>
          <option value="Sedang">Sedang</option>
          <option value="Tinggi">Tinggi</option>
        </select>
        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah
        </button>
      </div>
      {terlaluPanjang && (
        <p className="galat" role="alert">
          Judul tugas maksimal 60 karakter ({title.length}/60).
        </p>
      )}
    </form>
  );
}

export default TaskForm;
