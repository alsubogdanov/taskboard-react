export default function TaskItem({ task, onToggle, onDelete, onStar }) {
  function handleDelete() {
    if (confirm(`Удалить «${task.title}»?`)) {
      onDelete(task.id);
    }
  }

  return (
    <li className={`task d-flex aic g2 ${task.done ? "task--done" : ""}`}>
      <button
        type="button"
        className="task__circle"
        aria-label="Отметить выполненной"
        onClick={() => onToggle(task.id)}
      ></button>
      <div className="task__text">
        <p className="task__title">{task.title}</p>
        <p className="task__meta">
          {task.time} · {task.category}
        </p>
      </div>
      <button
        type="button"
        className="task__star"
        aria-label="Важная задача"
        onClick={() => onStar(task.id)}
      >
        {task.important ? "★" : "☆"}
      </button>
      <span className="tag">{task.priority}</span>
      <button type="button" className="task__delete" aria-label="Удалить" onClick={handleDelete}>
        ×
      </button>
    </li>
  );
}
