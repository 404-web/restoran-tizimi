import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks";

/* eslint-disable react-refresh/only-export-components -- ROLES va hooklar Provider bilan bitta faylda */
export const ROLES = {
  ofitsiant: { label: "Ofitsiant", pages: ["menu", "cart"] },
  oshpaz: { label: "Oshpaz", pages: ["orders"] },
  admin: { label: "Admin", pages: ["menu", "cart", "orders"] },
};

// 8-vazifa: ma'lumot (role) va funksiyalar (setRole, logout) ikki alohida context'da.
// Funksiyalar o'zgarmaydi — faqat ularni ishlatadigan komponentlar rol o'zgarganda qayta render bo'lmaydi.
const RoleStateContext = createContext(undefined);
const RoleActionsContext = createContext(undefined);

export function RoleProvider({ children }) {
  const [role, setRole] = useLocalStorage("restoran-role", null);

  // setRole (useState setter) barqaror, shuning uchun actions bir marta yaratiladi
  const actions = useMemo(() => ({ setRole, logout: () => setRole(null) }), [setRole]);

  return (
    <RoleActionsContext.Provider value={actions}>
      <RoleStateContext.Provider value={role}>{children}</RoleStateContext.Provider>
    </RoleActionsContext.Provider>
  );
}

export function useRoleActions() {
  const ctx = useContext(RoleActionsContext);
  if (ctx === undefined) throw new Error("useRoleActions() faqat <RoleProvider> ichida ishlaydi");
  return ctx;
}

export function useRole() {
  const role = useContext(RoleStateContext);
  const actions = useContext(RoleActionsContext);
  if (actions === undefined) throw new Error("useRole() faqat <RoleProvider> ichida ishlaydi");
  return { role, ...actions, pages: role ? ROLES[role].pages : [] };
}
