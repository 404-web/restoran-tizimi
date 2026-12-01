import { useDispatch, useSelector } from "react-redux";
import { usePrevious, useToggle } from "../hooks";
import { formatSum } from "../utils";
import { addItem, removeItem, clear, selectCart, selectCount, selectTotal } from "../store/cartSlice";
import { placeOrder } from "../store/ordersSlice";
import { useOnline } from "../context/OnlineContext";
import { useToast } from "../context/ToastContext";

export default function Cart() {
  const cart = useSelector(selectCart);
  const count = useSelector(selectCount);
  const total = useSelector(selectTotal);
  const dispatch = useDispatch();
  const isOnline = useOnline();
  const toast = useToast();

  const order = () => {
    dispatch(placeOrder(cart, total));
    dispatch(clear());
    setOpen(false);
    toast("Buyurtma qabul qilindi ✅");
  };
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
                    <button onClick={() => dispatch(removeItem(item.id))} aria-label={`${item.nom}: kamaytirish`}>
                      −
                    </button>
                    <span aria-live="polite">{item.soni}</span>
                    <button onClick={() => dispatch(addItem(item))} aria-label={`${item.nom}: ko'paytirish`}>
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

            <button className="btn btn-wide" disabled={!isOnline} onClick={order}>
              {isOnline ? "Buyurtma berish" : "Offline — yuborilmaydi"}
            </button>
            <button className="link clear" onClick={() => dispatch(clear())}>
              Savatchani tozalash
            </button>
          </>
        )}
      </aside>
    </>
  );
}
