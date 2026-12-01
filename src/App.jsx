import { useState } from "react";
import { useRole, ROLES } from "./context/RoleContext";
import { useOnline } from "./context/OnlineContext";
import Header from "./components/Header";
import RoleSelect from "./components/RoleSelect";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import Orders from "./components/Orders";

const PAGE_LABELS = { menu: "Menyu va savatcha", orders: "Buyurtmalar" };

export default function App() {
  const { role, pages } = useRole();
  const isOnline = useOnline();
  const [page, setPage] = useState("menu");

  // savatcha menyu bilan bitta ekranda turadi, shuning uchun "cart" alohida tab emas
  const tabs = pages.filter((p) => p !== "cart");
  const current = tabs.includes(page) ? page : tabs[0];

  return (
    <>
      {!isOnline && (
        <div className="offline" role="status">
          Internet yo'q — buyurtma yuborilmaydi
        </div>
      )}

      <Header />

      {!role ? (
        <RoleSelect />
      ) : (
        <>
          {tabs.length > 1 && (
            <nav className="wrap pages" aria-label="Bo'limlar">
              {tabs.map((p) => (
                <button
                  key={p}
                  className={p === current ? "tab active" : "tab"}
                  aria-pressed={p === current}
                  onClick={() => setPage(p)}
                >
                  {PAGE_LABELS[p]}
                </button>
              ))}
            </nav>
          )}

          <main className="wrap layout" aria-label={ROLES[role].label}>
            {current === "menu" && (
              <>
                <Menu />
                {pages.includes("cart") && <Cart />}
              </>
            )}
            {current === "orders" && <Orders />}
          </main>
        </>
      )}

      <footer className="footer">
        <div className="wrap">Narxlar so'mda, xizmat haqi kiritilmagan.</div>
      </footer>
    </>
  );
}
