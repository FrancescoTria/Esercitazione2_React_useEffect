/* 
Esercizio 1
Crea un componente Counter che usa useState per contare i click.
Usa useEffect per sincronizzare document.title con il valore del contatore (es. 'Click: 3').
Il titolo deve aggiornarsi ogni volta che cambia il contatore.
*/

import { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  // Aggiorna il titolo della pagina ad ogni cambio di conteggio
  useEffect(() => {
    document.title = `Click: ${count}`;
  }, [count]);

  return (
    <div className="flex flex-col items-center gap-3 p-1">
      <p className="text-xl">Contatore: {count}</p>
      <button
        className="rounded-2xl border px-4 py-2 shadow"
        onClick={() => setCount((c) => c + 1)}
        aria-label="Incrementa contatore"
      >
        Aggiungi click
      </button>
    </div>
  );
}
