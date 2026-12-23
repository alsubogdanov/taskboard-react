import { useState } from "react";
import Layout from "./components/Layout.jsx";
import StatCard from "./components/StatCard.jsx";
import Filters from "./components/Filters.jsx";
import TaskItem from "./components/TaskItem.jsx";
import Tip from "./components/Tip.jsx";
import NewTaskModal from "./components/NewTaskModal.jsx";
import { tasks as initialTasks } from "./data/tasks.js";
import {
  addTask,
  formatCount,
  getActive,
  getDone,
  getVisible,
  removeTask,
  searchTasks,
  sortByTime,
  toggleDone,
  toggleImportant,
} from "./utils/tasks.js";

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [isModalOpen, setModalOpen] = useState(false);

  const visible = sortByTime(searchTasks(getVisible(tasks, filter), query));

  function handleToggle(id) {
    setTasks(toggleDone(tasks, id));
  }

  function handleDelete(id) {
    setTasks(removeTask(tasks, id));
  }

  function handleStar(id) {
    setTasks(toggleImportant(tasks, id));
  }

  function handleClearDone() {
    setTasks(getActive(tasks));
  }

  function handleAdd(data) {
    setTasks(addTask(tasks, data));
    setModalOpen(false);
  }

  return (
    <Layout>
      <section className="greeting d-flex jcsb ais">
        <div>
          <span>Ваш личный ассистент</span>
          <h1 className="t1 dark">Мои задачи</h1>
          <p className="base">Держите планы в порядке — без лишней спешки.</p>
        </div>
        <button type="button" className="btn__accent" onClick={() => setModalOpen(true)}>
          Новая задача
          <img src="/assets/icons/tools.svg" className="icon" alt="" />
        </button>
      </section>

      <section className="stats d-flex g2 mt4">
        <StatCard label="Всего задач" value={tasks.length} note="На этой неделе" />
        <StatCard label="В работе" value={getActive(tasks).length} note="Продвигаются" />
        <StatCard label="Выполнено" value={getDone(tasks).length} note="Хороший темп" />
      </section>

      <Filters
        filter={filter}
        onChange={setFilter}
        query={query}
        onQueryChange={setFilter}
      />

      <section className="task-list mt3">
        <div className="d-flex jcsb aic">
          <h2 className="t3">Сегодня</h2>
          <div className="d-flex aic g2">
            <span className="task__meta">{formatCount(visible.length)}</span>
            {getDone(tasks).length > 0 && (
              <button type="button" className="btn__light" onClick={handleClearDone}>
                Очистить выполненные
              </button>
            )}
          </div>
        </div>
        <ul className="mt1">
          {visible.length === 0 && (
            <li className="task-list__empty">
              {query.trim() === "" ? "Задач нет" : `Ничего не найдено по запросу «${query.trim()}»`}
            </li>
          )}
          {visible.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onStar={handleStar}
            />
          ))}
        </ul>
      </section>

      <Tip />
      {isModalOpen && (
        <NewTaskModal onClose={() => setModalOpen(false)} onAdd={handleAdd} />
      )}
    </Layout>
  );
}
