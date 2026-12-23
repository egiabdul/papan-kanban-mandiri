// src/App.jsx (Integrasi Lengkap TaskForm + TaskList)
import { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const STORAGE_KEY = 'kanban-mandiri-tasks';
const CONTOH_TUGAS = [
  { id: 1, title: 'Contoh Tugas Awal dari PRD', priority: 'Tinggi', completed: false },
];

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return CONTOH_TUGAS;
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : CONTOH_TUGAS;
    } catch {
      return CONTOH_TUGAS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const handleToggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Papan Kanban Tugas Mandiri</h1>
        <p>Spec-Driven Vibe Coding, GitHub Workflow &amp; Vercel</p>
      </header>
      <section className="kartu">
        <h2>Tambah Tugas Baru</h2>
        <TaskForm onAddTask={handleAddTask} />
      </section>
      <section className="kartu">
        <h2>Daftar Tugas</h2>
        <TaskList
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
        />
      </section>
      <footer className="footer-app">Tugas tersimpan otomatis di browser Anda.</footer>
    </div>
  );
}

export default App;
