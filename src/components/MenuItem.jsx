import { useDispatch } from "react-redux";
import { useToggle } from "../hooks";
import { formatSum } from "../utils";
import { addItem } from "../store/cartSlice";
import { useToast } from "../context/ToastContext";

export default function MenuItem({ taom, index }) {
  const [isOpen, toggleOpen] = useToggle(false);
  const dispatch = useDispatch();
  const toast = useToast();

  // oldin onAdd App -> Menu -> MenuItem bo'ylab 3 qavat props bilan kelardi
  const onAdd = (t) => {
    dispatch(addItem(t));
    toast(`${t.nom} savatchaga qo'shildi`);
  };

  return (
    <li className="item">
      <span className="item-num">{String(index).padStart(2, "0")}</span>

      <div className="item-main">
        <div className="item-line">
          <h3 className="item-name">{taom.nom}</h3>
          <span className="leader" aria-hidden="true" />
          <span className="item-price">{formatSum(taom.narx)}</span>
        </div>
        {taom.tavsif && <p className="item-desc">{taom.tavsif}</p>}
        <div className="item-actions">
          <button className="link" onClick={toggleOpen}>
            Batafsil
          </button>
          <button className="add" onClick={() => onAdd(taom)} aria-label={`${taom.nom} — savatchaga qo'shish`}>
            Qo'shish +
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="sheet-bg" onClick={toggleOpen}>
          <div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={taom.nom}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="sheet-close" onClick={toggleOpen} aria-label="Yopish">
              ✕
            </button>
            <p className="eyebrow">{taom.kategoriya}</p>
            <h2 className="sheet-title">{taom.nom}</h2>
            <p className="sheet-text">{taom.tavsif || "Tavsif hali qo'shilmagan."}</p>
            <div className="sheet-foot">
              <span className="sheet-price">{formatSum(taom.narx)}</span>
              <button
                className="btn"
                onClick={() => {
                  onAdd(taom);
                  toggleOpen();
                }}
              >
                Savatchaga qo'shish
              </button>
            </div>
          </div>
        </div>
      )}
    </li>
  );
}
