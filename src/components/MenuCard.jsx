import { useToggle } from "../hooks";
import { formatSum } from "../utils";

export default function MenuCard({ taom, onAdd }) {
  const [isOpen, toggleOpen] = useToggle(false);

  return (
    <>
      <article className="card">
        <div className="card-img">{taom.rasm || "🍽"}</div>
        <div className="card-body">
          <span className="badge">{taom.kategoriya}</span>
          <h3>{taom.nom}</h3>
          <p className="price">{formatSum(taom.narx)}</p>
          <div className="card-actions">
            <button className="btn ghost" onClick={toggleOpen}>
              Batafsil
            </button>
            <button className="btn" onClick={() => onAdd(taom)}>
              Qo'shish
            </button>
          </div>
        </div>
      </article>

      {isOpen && (
        <div className="modal-bg" onClick={toggleOpen}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={toggleOpen} aria-label="Yopish">
              ×
            </button>
            <div className="modal-img">{taom.rasm || "🍽"}</div>
            <span className="badge">{taom.kategoriya}</span>
            <h2>{taom.nom}</h2>
            <p className="muted">{taom.tavsif || "Tavsif hali yo'q."}</p>
            <p className="price big">{formatSum(taom.narx)}</p>
            <button
              className="btn wide"
              onClick={() => {
                onAdd(taom);
                toggleOpen();
              }}
            >
              Savatchaga qo'shish
            </button>
          </div>
        </div>
      )}
    </>
  );
}
