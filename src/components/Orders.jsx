import { useDispatch, useSelector } from "react-redux";
import { markReady, selectOrders } from "../store/ordersSlice";
import { useToast } from "../context/ToastContext";
import { formatSum } from "../utils";

export default function Orders() {
  const orders = useSelector(selectOrders);
  const dispatch = useDispatch();
  const toast = useToast();

  return (
    <section className="orders" aria-labelledby="orders-title">
      <h2 id="orders-title" className="menu-title">
        Buyurtmalar
      </h2>

      {orders.length === 0 ? (
        <p className="state">Hozircha buyurtma yo'q.</p>
      ) : (
        <ul className="order-list">
          {orders.map((o) => (
            <li key={o.id} className={o.status === "tayyor" ? "order done" : "order"}>
              <div className="order-head">
                <b>#{String(o.id).slice(-4)}</b>
                <span>{new Date(o.time).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}</span>
                <span className="order-status">{o.status}</span>
              </div>
              <ul className="order-items">
                {o.items.map((i) => (
                  <li key={i.id}>
                    {i.nom} × {i.soni}
                  </li>
                ))}
              </ul>
              <div className="order-foot">
                <span>{formatSum(o.total)}</span>
                {o.status !== "tayyor" && (
                  <button
                    className="btn"
                    onClick={() => {
                      dispatch(markReady(o.id));
                      toast(`#${String(o.id).slice(-4)} tayyor 🍽️`);
                    }}
                  >
                    Tayyor
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
