// Esercizio 4 — Rifatto da zero: fetch con AbortController al cambio di productId
import { useEffect, useRef, useState } from "react";

// Usiamo JSONPlaceholder (todos) come API fittizia
// https://jsonplaceholder.typicode.com/todos/:id

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export default function ProductDetailsV2() {
  const [productId, setProductId] = useState<string>("");
  const [data, setData] = useState<Todo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // opzionale: teniamo un riferimento all'ultimo controller per abortire subito prima di uno nuovo
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const pid = productId.trim();
    if (!pid) {
      setData(null);
      setError(null);
      return;
    }

    // abort della richiesta precedente (se ancora in volo)
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError(null);

    const run = async () => {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/todos/${encodeURIComponent(
            pid
          )}`,
          { signal: controller.signal, headers: { Accept: "application/json" } }
        );

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = (await res.json()) as Partial<Todo>;

        // jsonplaceholder torna {} per id fuori range: gestiamolo come 404 logico
        if (typeof json.id === "undefined")
          throw new Error("Prodotto non trovato");

        if (!controller.signal.aborted) setData(json as Todo);
      } catch (err: any) {
        if (err?.name === "AbortError") return; // richieste abortite: ignora
        if (!controller.signal.aborted) {
          setError(err?.message || "Errore sconosciuto");
          setData(null);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    run();

    // cleanup: abort su unmount o prima del prossimo effetto
    return () => {
      controller.abort();
    };
  }, [productId]);

  return (
    <div className="flex flex-col gap-4 p-4 max-w-md">
      <div className="flex items-center gap-2">
        <label htmlFor="prodId" className="text-sm">
          Product ID
        </label>
        <input
          id="prodId"
          className="w-28 rounded-lg border px-2 py-1"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          inputMode="numeric"
          placeholder="es. 1"
        />
        <button
          type="button"
          className="rounded-2xl border px-3 py-1 shadow"
          onClick={() => setProductId((prev) => String(Number(prev || 0) + 1))}
          aria-label="Incrementa productId"
        >
          +1
        </button>
      </div>

      {loading && <p className="text-sm opacity-80">Carico i dettagli…</p>}
      {error && <p className="text-sm text-red-600">Errore: {error}</p>}

      {data && !loading && !error && (
        <div className="rounded-2xl border p-3 shadow">
          <p className="text-lg font-semibold">Todo #{data.id}</p>
          <p className="text-sm">Titolo: {data.title}</p>
          <p className="text-sm">Completato: {String(data.completed)}</p>
          <pre className="mt-2 overflow-auto rounded bg-gray-50 p-2 text-xs">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}

      {productId && !loading && !error && !data && (
        <p className="text-sm opacity-80">Nessun elemento caricato.</p>
      )}
    </div>
  );
}
