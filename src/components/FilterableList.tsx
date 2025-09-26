// Esercizio 6 — Lista scrollabile filtrabile con useLayoutEffect
import { useLayoutEffect, useMemo, useRef, useState } from "react";

type Category = "all" | "tech" | "home" | "sport";
type Item = { id: number; title: string; category: Exclude<Category, "all"> };

// Dataset di esempio per creare abbastanza contenuto da scorrere
const DATA: Item[] = Array.from({ length: 60 }, (_, i) => {
  const cats: Item["category"][] = ["tech", "home", "sport"];
  const category = cats[i % cats.length];
  return {
    id: i + 1,
    title: `${category.toUpperCase()} item ${i + 1}`,
    category,
  };
});

export default function FilterableList() {
  const [category, setCategory] = useState<Category>("all");
  const containerRef = useRef<HTMLDivElement>(null);

  const items = useMemo(() => {
    return category === "all"
      ? DATA
      : DATA.filter((x) => x.category === category);
  }, [category]);

  // Quando cambia il filtro, riportiamo lo scroll in cima PRIMA del paint
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.scrollTop = 0; // istantaneo, niente animazione, niente flicker
    }
  }, [category]);

  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="flex items-center gap-2">
        <label htmlFor="cat" className="text-sm">
          Categoria
        </label>
        <select
          id="cat"
          className="rounded-lg border px-3 py-2"
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
        >
          <option value="all">tutte</option>
          <option value="tech">tech</option>
          <option value="home">casa</option>
          <option value="sport">sport</option>
        </select>
        <span className="text-sm opacity-70">({items.length} elementi)</span>
      </div>

      <div
        ref={containerRef}
        className="h-64 overflow-auto rounded-2xl border p-3 shadow"
        aria-label="Lista scrollabile filtrabile"
      >
        <ul className="space-y-2">
          {items.map((it) => (
            <li key={it.id} className="rounded-lg border p-2">
              <p className="text-sm font-medium">{it.title}</p>
              <p className="text-xs opacity-70">categoria: {it.category}</p>
            </li>
          ))}
          {items.length === 0 && (
            <li className="text-sm opacity-70">Nessun elemento.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
