"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Capas de la imagen, de atrás hacia adelante. `left`, `top` y `size` (ancho)
 * son porcentajes del recuadro completo, de proporción 1366 × 974.
 */
const LAYERS = [
  { name: "notebook-hd", width: 1424, height: 1002, left: 4.905, top: 16.707, size: 83.675 },
  { name: "ventana-app", width: 880, height: 643, left: 11.6, top: 0.374, size: 37.775 },
  { name: "ventana-navbar-v2", width: 731, height: 614, left: -1.985, top: 38.215, size: 26.982 },
  { name: "ventana-fetch", width: 586, height: 755, left: 72.625, top: 26.369, size: 27.607 },
];

/**
 * Notebook de la portada: cada ventana de código flota por su cuenta y el
 * conjunto se inclina levemente siguiendo el mouse.
 */
export default function HeroNotebook() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest("section");
    if (!el || !hero) return;
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    const tilt = (x: number, y: number) => {
      el.style.setProperty("--tilt-x", x.toFixed(3));
      el.style.setProperty("--tilt-y", y.toFixed(3));
    };
    const onMove = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      tilt((event.clientX - box.left) / box.width - 0.5, (event.clientY - box.top) / box.height - 0.5);
    };
    const onLeave = () => tilt(0, 0);

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="hero-notebook">
      <div className="hero-tilt">
        <div className="hero-image">
          {LAYERS.map(({ name, width, height, left, top, size }) => (
            <Image
              key={name}
              src={`/images/hero/${name}.png`}
              alt={name === "notebook-hd" ? "Notebook con el logo de KimTech y ventanas de código" : ""}
              draggable={false}
              width={width}
              height={height}
              sizes={`(max-width: 768px) ${Math.ceil(size)}vw, ${Math.ceil(size * 0.55)}vw`}
              loading="eager"
              fetchPriority={name === "notebook-hd" ? "high" : undefined}
              className={`hero-layer hero-${name}`}
              style={{ left: `${left}%`, top: `${top}%`, width: `${size}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
