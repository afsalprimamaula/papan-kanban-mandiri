import { useState } from "react";

const MAX_TITLE_LENGTH = 60;

/**
 * Formulir untuk menambahkan tugas baru sesuai kontrak PRD Iterasi 1.
 * @param {{ onAddTask: (newTask: { id: number, title: string, priority: "Rendah" | "Sedang" | "Tinggi", completed: boolean }) => void }} props
 */
function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Sedang");

  const trimmedTitle = title.trim();
  const isEmpty = trimmedTitle.length === 0;
  const isTooLong = title.length > MAX_TITLE_LENGTH;
  const isSubmitDisabled = isEmpty || isTooLong;

  function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitDisabled) {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: trimmedTitle,
      priority,
      completed: false,
    };

    onAddTask(newTask);
    setTitle("");
    setPriority("Sedang");
  }

  return (
    <form className="kartu" onSubmit={handleSubmit}>
      <div className="baris">
        <input
          type="text"
          className="input"
          placeholder="Tulis judul tugas (maks. 60 karakter)..."
          aria-label="Judul tugas"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
        <select
          className="select"
          aria-label="Prioritas tugas"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option value="Rendah">Rendah</option>
          <option value="Sedang">Sedang</option>
          <option value="Tinggi">Tinggi</option>
        </select>
        <button
          type="submit"
          className="tombol"
          disabled={isSubmitDisabled}
        >
          Tambah Tugas
        </button>
      </div>
      {isTooLong && (
        <p className="galat">
          Judul tugas tidak boleh lebih dari {MAX_TITLE_LENGTH} karakter (saat ini{" "}
          {title.length} karakter).
        </p>
      )}
    </form>
  );
}

export default TaskForm;
