import { useState } from "react";
import { useFetch, useDebounce } from "../hooks";
import MenuCard from "./MenuCard";

export default function Menu({ onAdd }) {
  const { data: menu, loading, error, refetch } = useFetch("/menu.json");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Hammasi");
  const debouncedSearch = useDebounce(search, 500);

  if (loading && !menu) {
    return <p className="state">⏳ Menyu yuklanmoqda...</p>;
  }

  if (error) {
    return (
      <div className="state error">
        <p>❌ Menyuni yuklab bo'lmadi: {error}</p>
        <button className="btn" onClick={refetch}>
          Qayta urinish
        </button>
      </div>
    );
  }

  if (!menu) return null;

  const categories = ["Hammasi", ...new Set(menu.map((t) => t.kategoriya))];

  const filtered = menu.filter((t) => {
    const byCategory = category === "Hammasi" || t.kategoriya === category;
    const bySearch = t.nom.toLowerCase().includes(debouncedSearch.trim().toLowerCase());
    return byCategory && bySearch;
  });

  return (
    <section>
      <div className="menu-head">
        <h2>Menyu</h2>
        <button className="btn ghost" onClick={refetch} disabled={loading}>
          {loading ? "Yangilanmoqda..." : "↻ Menyuni yangilash"}
        </button>
      </div>

      <input
        className="search"
        type="search"
        placeholder="Taom qidirish..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {search !== debouncedSearch && <p className="muted small">qidirilmoqda...</p>}

      <div className="chips">
        {categories.map((c) => (
          <button
            key={c}
            className={c === category ? "chip active" : "chip"}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="state">«{debouncedSearch}» bo'yicha taom topilmadi</p>
      ) : (
        <div className="grid">
          {filtered.map((taom) => (
            <MenuCard key={taom.id} taom={taom} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  );
}
