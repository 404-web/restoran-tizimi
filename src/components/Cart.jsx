import { usePrevious, useToggle } from "../hooks";
import { formatSum } from "../utils";

export default function Cart({ cart, onPlus, onMinus, onClear, isOnline }) {
  const count = cart.reduce((sum, item) => sum + item.soni, 0);
  const total = cart.reduce((sum, item) => sum + item.narx * item.soni, 0);
  const prevCount = usePrevious(count);
  // telefonda savatcha pastdan chiqadigan panel — shu hook bilan ochiladi
  const [isOpen, toggleOpen, setOpen] = useToggle(false);

  return (
    <>
      <button className="cart-bar" onClick={toggleOpen} aria-expanded={isOpen}>
        <span>Buyurtma · {count} ta</span>
        <b>{formatSum(total)}</b>
      </button>

      {isOpen && <div className="cart-backdrop" onClick={() => setOpen(false)} />}

      <aside className={isOpen ? "cart open" : "cart"} aria-label="Savatcha">
        <div className="cart-head">
          <h2 className="cart-title">Buyurtma</h2>
          <button className="link cart-hide" onClick={() => setOpen(false)}>
            Yopish
          </button>
        </div>

        {prevCount !== undefined && prevCount !== count && (
          <p className="cart-change">
            oldin: {prevCount} ta → hozir: {count} ta
          </p>
        )}

        {cart.length === 0 ? (
          <p className="cart-empty">Hali hech narsa tanlanmadi. Menyudan taom qo'shing.</p>
        ) : (
          <>
            <ul className="lines">
              {cart.map((item) => (
                <li key={item.id} className="line">
                  <div className="line-info">
                    <span className="line-name">{item.nom}</span>
                    <span className="line-sum">{formatSum(item.narx * item.soni)}</span>
                  </div>
                  <div className="qty">
                    <button onClick={() => onMinus(item.id)} aria-label={`${item.nom}: kamaytirish`}>
                      −
                    </button>
                    <span aria-live="polite">{item.soni}</span>
                    <button onClick={() => onPlus(item.id)} aria-label={`${item.nom}: ko'paytirish`}>
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="total">
              <span>Jami · {count} ta</span>
              <b>{formatSum(total)}</b>
            </div>

            <button className="btn btn-wide" disabled={!isOnline}>
              {isOnline ? "Buyurtma berish" : "Offline — yuborilmaydi"}
            </button>
            <button className="link clear" onClick={onClear}>
              Savatchani tozalash
            </button>
          </>
        )}
      </aside>
    </>
  );
}
