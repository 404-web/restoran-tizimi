import { usePrevious } from "../hooks";
import { formatSum } from "../utils";

export default function Cart({ cart, onPlus, onMinus, onClear, isOnline }) {
  const count = cart.reduce((sum, item) => sum + item.soni, 0);
  const total = cart.reduce((sum, item) => sum + item.narx * item.soni, 0);
  const prevCount = usePrevious(count);

  return (
    <aside className="cart">
      <h2>🛒 Savatcha</h2>

      {prevCount !== undefined && prevCount !== count && (
        <p className="muted small">
          oldin: {prevCount} ta → hozir: {count} ta
        </p>
      )}

      {cart.length === 0 ? (
        <p className="muted">Savatcha bo'sh. Menyudan taom qo'shing.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id}>
                <div>
                  <b>{item.nom}</b>
                  <span className="muted small">{formatSum(item.narx * item.soni)}</span>
                </div>
                <div className="qty">
                  <button onClick={() => onMinus(item.id)} aria-label="Kamaytirish">
                    −
                  </button>
                  <span>{item.soni}</span>
                  <button onClick={() => onPlus(item.id)} aria-label="Ko'paytirish">
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="total">
            <span>Jami ({count} ta):</span>
            <b>{formatSum(total)}</b>
          </div>

          <button className="btn wide" disabled={!isOnline}>
            {isOnline ? "Buyurtma berish" : "Offline — yuborilmaydi"}
          </button>
          <button className="btn ghost wide" onClick={onClear}>
            Tozalash
          </button>
        </>
      )}
    </aside>
  );
}
