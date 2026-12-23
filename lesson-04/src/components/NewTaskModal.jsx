import { useState } from "react";

const CATEGORIES = ["Личное", "Учёба", "Здоровье", "Для себя", "Дом"];
const PRIORITIES = ["Низкий", "Обычный", "Высокий"];
const MAX_TITLE = 60;

const EMPTY_TASK = {
  title: "",
  time: "09:00",
  category: "Личное",
  priority: "Обычный",
  important: false,
};

export default function NewTaskModal({ onClose, onAdd }) {
  const [form, setForm] = useState(EMPTY_TASK);

  const canSave = form.title !== "";

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, name: type === "checkbox" ? checked : value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!canSave) {
      return;
    }
    onAdd(form);
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div className="modal modal--open" onClick={handleBackdropClick}>
      <form className="modal__window" onSubmit={handleSubmit}>
        <button type="button" className="modal__close" aria-label="Закрыть" onClick={onClose}>
          ×
        </button>

        <p className="modal__label">Новая запись</p>
        <h2 className="t2 mt1">Добавить задачу</h2>
        <p className="base mt1">Запишите то, что важно не забыть.</p>

        <label className="field mt3">
          <span className="field__label">Название задачи · {form.title.length} / {MAX_TITLE}</span>
          <input
            type="text"
            name="title"
            placeholder="Например, подготовить презентацию"
            value={form.title}
            onChange={handleChange}
          />
        </label>
        {form.title !== "" && !canSave && (
          <p className="field__error mt1">Название не может состоять из одних пробелов</p>
        )}

        <div className="d-flex g2 mt2">
          <label className="field">
            <span className="field__label">Время</span>
            <input type="time" name="time" value={form.time} onChange={handleChange} />
          </label>
          <label className="field">
            <span className="field__label">Приоритет</span>
            <select name="priority" value={form.priority} onChange={handleChange}>
              {PRIORITIES.map((priority) => (
                <option key={priority}>{priority}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="d-flex g1 mt2">
          {CATEGORIES.map((category) => (
            <label key={category} className="chip">
              <input
                type="radio"
                name="category"
                checked={form.category === category}
                onChange={handleChange}
              />
              {category}
            </label>
          ))}
        </div>

        <div className="d-flex mt2">
          <label className="chip">
            <input
              type="checkbox"
              name="important"
              checked={form.important}
              onChange={handleChange}
            />
            Важная задача
          </label>
        </div>

        <div className="d-flex jce g2 mt4">
          <button type="button" className="btn__light" onClick={onClose}>
            Отмена
          </button>
          <button type="submit" className="btn__accent" disabled={!canSave}>
            Сохранить
            <img src="/assets/icons/tools.svg" className="icon" alt="" />
          </button>
        </div>
      </form>
    </div>
  );
}
