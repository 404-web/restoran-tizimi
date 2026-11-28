import { useLocalStorage, useOnlineStatus } from "./hooks";
import Menu from "./components/Menu";
import Cart from "./components/Cart";

export default function App() {
  const [cart, setCart] = useLocalStorage("restoran-cart", []);
  const isOnline = useOnlineStatus();

  const addToCart = (taom) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === taom.id);
      if (exists) {
        return prev.map((item) =>
          item.id === taom.id ? { ...item, soni: item.soni + 1 } : item
        );
      }
      return [...prev, { id: taom.id, nom: taom.nom, narx: taom.narx, soni: 1 }];
    });
  };

  const plus = (id) =>
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, soni: item.soni + 1 } : item)));

  const minus = (id) =>
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, soni: item.soni - 1 } : item))
        .filter((item) => item.soni > 0)
    );

  return (
    <>
      {!isOnline && <div className="offline">📡 Offline — buyurtma yuborilmaydi</div>}

      <header className="header">
        <h1>
          Restoran <span>tizimi</span>
        </h1>
        <p className="muted">Milliy taomlar · tez buyurtma</p>
      </header>

      <main className="layout">
        <Menu onAdd={addToCart} />
        <Cart
          cart={cart}
          onPlus={plus}
          onMinus={minus}
          onClear={() => setCart([])}
          isOnline={isOnline}
        />
      </main>
    </>
  );
}
