import { useEffect, useState } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";

const STORAGE_KEY = "kanban-mandiri-tasks";

function loadInitialTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function App() {
  const [tasks, setTasks] = useState(loadInitialTasks);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Abaikan jika penyimpanan browser tidak tersedia atau penuh.
    }
  }, [tasks]);

  function handleAddTask(newTask) {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  }

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Papan Kanban Mandiri</h1>
        <p>Catat tugas praktikum berprioritas dengan penyimpanan otomatis.</p>
      </header>

      <TaskForm onAddTask={handleAddTask} />

      <section className="kartu">
        <p className="kosong">
          Total tugas tersimpan: <strong>{tasks.length}</strong>
        </p>
      </section>
    </div>
  );
}

export default App;
