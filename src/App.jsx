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
      {!isOnline && (
        <div className="offline" role="status">
          Internet yo'q — buyurtma yuborilmaydi
        </div>
      )}

      <header className="header">
        <div className="wrap header-in">
          <span className="brand">Restoran tizimi</span>
          <span className="header-meta">Milliy oshxona</span>
        </div>
      </header>

      <main className="wrap layout">
        <Menu onAdd={addToCart} />
        <Cart
          cart={cart}
          onPlus={plus}
          onMinus={minus}
          onClear={() => setCart([])}
          isOnline={isOnline}
        />
      </main>

      <footer className="footer">
        <div className="wrap">Narxlar so'mda, xizmat haqi kiritilmagan.</div>
      </footer>
    </>
  );
}
