import { useTheme } from "../context/ThemeContext";
import { useRole, ROLES } from "../context/RoleContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { role, logout } = useRole();

  return (
    <header className="header">
      <div className="wrap header-in">
        <span className="brand">Restoran tizimi</span>
        <div className="header-right">
          {role && (
            <>
              <span className="header-meta">{ROLES[role].label}</span>
              <button className="link" onClick={logout}>
                Chiqish
              </button>
            </>
          )}
          <button
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Yorug' rejimga o'tish" : "Qorong'i rejimga o'tish"}
            title={theme === "dark" ? "Yorug' rejim" : "Qorong'i rejim"}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </header>
  );
}
