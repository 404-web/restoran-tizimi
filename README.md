# Restoran tizimi

Kafe va restoran uchun buyurtma tizimi (Vite + React). Har darsda yangi qism qo'shiladi.
1-qadam — **custom hooks** (26.11).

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
