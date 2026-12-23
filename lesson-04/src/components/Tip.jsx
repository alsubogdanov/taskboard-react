import { useState } from "react";
import { tips } from "../data/tips.js";

export default function Tip() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(true);

  function handleNext() {
    setIndex((prev) => (prev + 1) % tips.length);
  }

  return (
    <section className="tip d-flex g2 mt3 mb5">
      <img src="/assets/icons/home.svg" className="icon" alt="" />
      <div>
        <p className="tip__title">Небольшой совет</p>
        {open && (
          <>
            <p className="mt1">{tips[index]}</p>
            <div className="d-flex aic g1 mt2">
              {tips.map((tip, i) => (
                <span key={tip} className={`dot ${i === index ? "dot--active" : ""}`}></span>
              ))}
            </div>
          </>
        )}
        <div className="d-flex g1 mt2">
          {open && (
            <button type="button" className="btn__light" onClick={handleNext}>
              Другой совет
            </button>
          )}
          <button type="button" className="btn__light" onClick={() => setOpen(!open)}>
            {open ? "Скрыть" : "Показать"}
          </button>
        </div>
      </div>
    </section>
  );
}
