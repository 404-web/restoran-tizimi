import { useRoleActions, ROLES } from "../context/RoleContext";

const HINTS = {
  ofitsiant: "Menyu va savatcha — mijoz buyurtmasini oladi",
  oshpaz: "Buyurtmalar — tayyor bo'lganini belgilaydi",
  admin: "Hamma bo'limlar",
};

export default function RoleSelect() {
  // faqat funksiya kerak — rol o'zgarganda bu komponent qayta render bo'lmaydi (8-vazifa)
  const { setRole } = useRoleActions();

  return (
    <main className="wrap role-screen">
      <h1 className="menu-title">Kirish</h1>
      <p className="role-sub">Kim sifatida ishlaysiz?</p>
      <div className="roles">
        {Object.entries(ROLES).map(([key, r]) => (
          <button key={key} className="role-card" onClick={() => setRole(key)}>
            <b>{r.label}</b>
            <span>{HINTS[key]}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
