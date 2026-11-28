import { useState } from "react";
import { useFetch, useDebounce } from "../hooks";
import MenuItem from "./MenuItem";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export default function Menu({ onAdd }) {
  const { data: menu, loading, error, refetch } = useFetch("/menu.json");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Hammasi");
  const debouncedSearch = useDebounce(search, 500);

  if (loading && !menu) {
    return <p className="state">Menyu yuklanmoqda…</p>;
  }

  if (error) {
    return (
      <div className="state state-error">
        <p>Menyuni yuklab bo'lmadi — {error}</p>
        <button className="btn" onClick={refetch}>
          Qayta urinish
        </button>
      </div>
    );
  }

  if (!menu) return null;

  const categories = [...new Set(menu.map((t) => t.kategoriya))];
  const query = debouncedSearch.trim().toLowerCase();

  // har kategoriya o'z bo'limi; qidiruv va filtrdan o'tganlar qoladi
  const groups = categories
    .filter((c) => category === "Hammasi" || c === category)
    .map((c) => ({
      name: c,
      number: ROMAN[categories.indexOf(c)],
      items: menu.filter((t) => t.kategoriya === c && t.nom.toLowerCase().includes(query)),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <section className="menu" aria-labelledby="menu-title">
      <div className="menu-top">
        <h2 id="menu-title" className="menu-title">
          Menyu
        </h2>
        <button className="link" onClick={refetch} disabled={loading}>
          {loading ? "Yangilanmoqda…" : "Menyuni yangilash"}
        </button>
      </div>

      <div className="toolbar">
        <nav className="tabs" aria-label="Kategoriyalar">
          {["Hammasi", ...categories].map((c) => (
            <button
              key={c}
              className={c === category ? "tab active" : "tab"}
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </nav>
        <label className="search">
          <span className="sr-only">Taom qidirish</span>
          <input
            type="search"
            placeholder="Qidirish"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search !== debouncedSearch && <span className="search-wait">…</span>}
        </label>
      </div>

      {groups.length === 0 ? (
        <p className="state">«{debouncedSearch}» bo'yicha hech narsa topilmadi.</p>
      ) : (
        groups.map((g) => (
          <div key={g.name} className="group">
            <h3 className="group-title">
              <span>{g.number}</span>
              {g.name}
            </h3>
            <ul className="items">
              {g.items.map((taom) => (
                <MenuItem key={taom.id} taom={taom} index={taom.id} onAdd={onAdd} />
              ))}
            </ul>
          </div>
        ))
      )}
    </section>
  );
}
