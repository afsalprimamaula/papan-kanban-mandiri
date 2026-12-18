import { useState } from "react";

const FILTER_OPTIONS = ["Semua", "Aktif", "Selesai"];

/**
 * Komponen daftar tugas beserta filter status, badge prioritas, dan aksi tugas.
 * @param {{
 *   tasks: Array<{ id: number, title: string, priority: "Rendah" | "Sedang" | "Tinggi", completed: boolean }>,
 *   onToggleTask: (id: number) => void,
 *   onDeleteTask: (id: number) => void
 * }} props
 */
function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "Aktif"
        ? !task.completed
        : filter === "Selesai"
          ? task.completed
          : true;
    const matchesSearch =
      normalizedQuery === "" ||
      task.title.toLowerCase().includes(normalizedQuery);
    return matchesFilter && matchesSearch;
  });

  const completedCount = tasks.filter((task) => task.completed).length;
  const completionPercentage =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  return (
    <div>
      <div className="baris baris-pencarian">
        <input
          type="text"
          className="input"
          placeholder="Cari judul tugas..."
          aria-label="Cari judul tugas"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>

      <div className="baris baris-filter">
        <div className="baris grup-filter">
          {FILTER_OPTIONS.map((status) => (
            <button
              key={status}
              type="button"
              className={`tombol tombol-filter ${filter === status ? "aktif" : ""}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <span className="ringkasan-progres">
          {completedCount} dari {tasks.length} selesai ({completionPercentage}%)
        </span>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={completionPercentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progres penyelesaian tugas"
      >
        <div
          className="progress-fill"
          style={{ width: `${completionPercentage}%` }}
        />
      </div>

      {filteredTasks.length === 0 ? (
        <p className="kosong">Tidak ada tugas pada kategori ini.</p>
      ) : (
        <ul className="daftar-tugas">
          {filteredTasks.map((task) => (
            <li key={task.id} className="item-tugas">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
                aria-label={`Tandai ${task.title} selesai`}
              />
              <span
                className={`judul-tugas ${task.completed ? "selesai" : ""}`}
              >
                {task.title}
              </span>
              <span className={`badge badge-${task.priority}`}>
                {task.priority}
              </span>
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
