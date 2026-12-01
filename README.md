# Restoran tizimi

Kafe va restoran uchun buyurtma tizimi (Vite + React). Har darsda yangi qism qo'shiladi.
1-qadam — **custom hooks** (26.11).
2-qadam — **Context vs Redux** (28.11): tema, rollar, Redux savatcha, buyurtmalar, toast.

```bash
npm install
npm run dev
```

## Imkoniyatlar

- Menyu `public/menu.json` dan yuklanadi, yuklanish va xato holati ekranda ko'rinadi
- Taom qidiruvi (500 ms debounce) va kategoriya bo'yicha filtr
- Har taomda «Batafsil» oynasi
- Savatcha: soni +/−, jami summa, F5 dan keyin ham saqlanadi, boshqa tabda ham yangilanadi
- Internet uzilsa «Offline» banneri, buyurtma tugmasi o'chadi

## Mening hooklarim

Hammasi `src/hooks/` da, `src/hooks/index.js` dan bitta joydan import qilinadi.

| Hook | Nima qiladi | Qayerda ishlatdim |
|---|---|---|
| `useFetch(url)` | Ma'lumotni yuklaydi, `{ data, loading, error, refetch }` qaytaradi. Eski so'rovni `AbortController` bilan to'xtatadi, 404/500 ni o'zim tekshiraman, chunki `fetch` buni xato deb hisoblamaydi. | Menyu sahifasi, «Menyuni yangilash» tugmasi |
| `useLocalStorage(key, initial)` | `useState` ga o'xshaydi, lekin qiymatni localStorage'ga yozadi. Birinchi renderda o'qiydi, buzilgan JSON bo'lsa yiqilmaydi. `storage` hodisasini tinglaydi — ikkinchi tabda savatcha o'zgarsa bu yerda ham yangilanadi. | Savatcha |
| `useToggle(initial)` | `true/false` almashtiradi, `[value, toggle, setValue]` qaytaradi. | Taomdagi «Batafsil» oynasi va telefonda pastdan chiqadigan savatcha |
| `useDebounce(value, delay)` | Qiymatni `delay` ms kutib qaytaradi, har harfda qidirmaslik uchun. Cleanup'da taymerni tozalaydi. | Menyu qidiruvi |
| `useOnlineStatus()` | `online` / `offline` hodisalarini tinglaydi, komponent yopilganda listener'larni olib tashlaydi. | Offline banner, buyurtma tugmasi |
| `usePrevious(value)` | Oldingi qiymatni qaytaradi. | Savatchada «oldin: 2 ta → hozir: 3 ta» |

Bajarilgan vazifalar: 🟢 1–4 · 🟡 5, 7, 8 · 🔴 9, 10.

Sahifa komponentlarida `useState(loading)` / `useState(error)` yo'q — hammasi hooklar ichida.


## 2-qadam: Context va Redux (28.11)

- **Tema** ☀️/🌙 — header'dagi tugma. Qorong'i rejim standart (oshxona ekrani uchun), F5 dan keyin saqlanadi.
- **Rollar** — kirishda tanlanadi: **Ofitsiant** (Menyu + Savatcha), **Oshpaz** (Buyurtmalar), **Admin** (hammasi). Rol F5 dan keyin saqlanadi, «Chiqish» bilan almashadi.
- **Buyurtmalar** — ofitsiant «Buyurtma berish»ni bossa, oshpaz ekranida paydo bo'ladi, oshpaz «Tayyor» qiladi.
- **Toast** — «Buyurtma qabul qilindi ✅», 3 soniyadan keyin yo'qoladi.

| Fayl | Nima |
|---|---|
| `src/context/ThemeContext.jsx` | `ThemeProvider` + `useTheme()` |
| `src/context/RoleContext.jsx` | `RoleProvider` + `useRole()` / `useRoleActions()` |
| `src/context/ToastContext.jsx` | `ToastProvider` + `useToast()` |
| `src/context/OnlineContext.jsx` | `OnlineProvider` + `useOnline()` |
| `src/store/cartSlice.js` | `addItem`, `removeItem`, `clear` + `selectCount`, `selectTotal` |
| `src/store/ordersSlice.js` | `placeOrder`, `markReady` |

Har bir hook Provider'dan tashqarida chaqirilsa `throw new Error(...)` bilan tushunarli xato beradi.
Komponentlarda `useContext(...)` to'g'ridan-to'g'ri yo'q — faqat `useTheme()`, `useRole()`, `useToast()`, `useOnline()`.

## Context yoki Redux?

| Holat | Qayerda | Nega |
|---|---|---|
| Tema | Context | Kamdan-kam o'zgaradi (kuniga 1–2 marta), lekin butun ilovaga kerak — Context uchun ideal. |
| Rol | Context | Faqat kirish/chiqishda o'zgaradi va navigatsiyani boshqaradi — oddiy global qiymat, Redux ortiqcha. |
| Savatcha | Redux | Har «+» bosilganda o'zgaradi; Redux'da faqat `useSelector` bilan kerakli qismni o'qigan komponent qayta render bo'ladi. |
| Buyurtmalar | Redux | Ikki xil ekran (ofitsiant yaratadi, oshpaz o'zgartiradi) bitta ro'yxatni o'zgartiradi — amallar DevTools'da ko'rinadi. |
| Menyu filtrlari (kategoriya, qidiruv) | Lokal `useState` | Faqat Menyu komponentiga kerak — global qilish shart emas. |
| Online holat | Context | Brauzer hodisasidan keladi, kamdan-kam o'zgaradi, bir nechta joyga kerak. |
| Toast | Context | Funksiyani (`toast()`) istalgan joyga yetkazish kerak, xolos. |

## Prop drilling: oldin → keyin

**Oldin:** `onAdd` App → Menu → MenuItem bo'ylab 3 qavat props bilan tushardi, Menu uni o'zi ishlatmasdi — faqat uzatardi.
`isOnline` esa App → Cart props bilan kelardi.

```jsx
// App
<Menu onAdd={addToCart} />
// Menu
<MenuItem taom={taom} onAdd={onAdd} />
```

**Keyin:** MenuItem savatchaga o'zi qo'shadi (`dispatch(addItem)`) va xabarni `useToast()` dan oladi; `isOnline` — `useOnline()` dan.

```jsx
<Menu />
<MenuItem taom={taom} />
```

## RoleContext ikkiga bo'lindi

`RoleStateContext` (faqat `role`) va `RoleActionsContext` (`setRole`, `logout` — `useMemo` bilan barqaror).
Faqat funksiya kerak bo'lgan komponent (`RoleSelect`) `useRoleActions()` ni ishlatadi va rol o'zgarganda qayta render bo'lmaydi.

> React DevTools → Profiler skrinshoti: _qo'shiladi_ (`docs/profiler-oldin.png`, `docs/profiler-keyin.png`).

## AI tekshiruvi

AI'dan «restoran savatchasi uchun Context yoz» deb so'radim. Qisqartirilgan javob:

```jsx
const CartContext = createContext();
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const addItem = (item) => setCart([...cart, item]);
  const total = cart.reduce((s, i) => s + i.narx, 0);
  return (
    <CartContext.Provider value={{ cart, addItem, total }}>{children}</CartContext.Provider>
  );
}
```

**Nega bu yerda Redux yaxshiroq:**
1. `value={{ ... }}` har renderda yangi obyekt — savatcha o'zgarsa, `useContext(CartContext)` ni ishlatgan **hamma** komponent (faqat `addItem` kerak bo'lgan har bir taom kartasi ham) qayta render bo'ladi. Redux'da `useSelector` faqat tanlangan qism o'zgarganda render qiladi.
2. Savatcha va buyurtmalar bir-biriga bog'liq (buyurtma berilganda savatcha tozalanadi) va bir nechta rol o'zgartiradi — Redux'da har amal (`cart/addItem`, `orders/placeOrder`) DevTools'da ketma-ket ko'rinadi, xatoni topish oson.

**AI kodidagi zaif joy:** `addItem` bir xil taomni qayta qo'shsa yangi qator qo'shadi (`soni` oshmaydi) va `setCart([...cart, item])` eski `cart` ga tayanadi — tez ketma-ket bosilsa qo'shilgan narsa yo'qolishi mumkin. To'g'risi: `setCart(prev => ...)` va bor qatorda `soni + 1`.
