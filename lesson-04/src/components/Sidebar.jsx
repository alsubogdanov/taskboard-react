export default function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className="nav d-flex f-column g2">
        <a href="#" className="d-flex g1">
          <img src="/assets/icons/home.svg" className="icon" alt="" />
          Обзор
        </a>
        <a href="#" className="d-flex g1 active">
          <img src="/assets/icons/tasks.svg" className="icon" alt="" />
          Задачи
        </a>
        <a href="#" className="d-flex g1">
          <img src="/assets/icons/tools.svg" className="icon" alt="" />
          Инструменты
        </a>
        <a href="#" className="d-flex g1">
          <img src="/assets/icons/gallery.svg" className="icon" alt="" />
          Галерея
        </a>
      </nav>
    </aside>
  );
}
