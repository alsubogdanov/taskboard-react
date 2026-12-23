export default function Header() {
  return (
    <header className="d-flex jcsb aic">
      <div className="logo d-flex jcsb aic g1">
        <div className="logo__img">m</div>
        <div className="logo__text">
          <h3 className="logo__text-title">morrow</h3>
          <span>личный ассистент</span>
        </div>
      </div>
      <div className="header__items d-flex g2">
        <form className="d-flex g1">
          <img src="/assets/icons/search.svg" className="icon" alt="search" />
          <input type="search" placeholder="Поиск" />
        </form>
        <button className="btn">
          <img src="/assets/icons/bell.svg" className="icon" alt="bell" />
        </button>
        <span className="avatar">AK</span>
      </div>
    </header>
  );
}
