// Esercizio 2 — Timer con setInterval
import { useEffect, useRef, useState } from "react";

export default function TimerCounter() {
  const [count, setCount] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const stop = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    // Avvio al mount
    intervalRef.current = window.setInterval(() => {
      setCount((c) => c + 1);
    }, 1000);

    // Cleanup all'unmount per evitare memory leak
    return () => {
      stop();
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-3 p-4">
      <p className="text-xl">Timer: {count}s</p>
      <button
        className="rounded-2xl border px-4 py-2 shadow"
        onClick={stop}
        aria-label="Ferma il timer"
      >
        Stop
      </button>
    </div>
  );
}
