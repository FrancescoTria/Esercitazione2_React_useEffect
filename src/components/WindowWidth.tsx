// Esercizio 3 — Larghezza finestra con listener 'resize'
import { useEffect, useState } from "react";

export default function WindowWidth() {
  const getWidth = () =>
    typeof window !== "undefined" ? window.innerWidth : 0;
  const [width, setWidth] = useState<number>(getWidth());

  useEffect(() => {
    const handleResize = () => setWidth(getWidth());
    window.addEventListener("resize", handleResize);
    // Sincronizza subito al mount
    handleResize();
    // Cleanup all'unmount per evitare memory leak
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-3 p-4">
      <p className="text-xl">Larghezza finestra: {width}px</p>
    </div>
  );
}
