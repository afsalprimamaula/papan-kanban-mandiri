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

  return (
    <div>
      <div className="baris" style={{ marginBottom: "0.75rem" }}>
        <input
          type="text"
          className="input"
          placeholder="Cari judul tugas..."
          aria-label="Cari judul tugas"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>

      <div
        className="baris"
        style={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <div className="baris">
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
        <span style={{ fontSize: "0.875rem", color: "#475569" }}>
          {completedCount} dari {tasks.length} selesai
        </span>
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
