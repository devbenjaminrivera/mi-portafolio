"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Notebook de la portada: flota y se inclina levemente siguiendo el mouse. */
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
        <Image
          src="/images/hero-notebook.png"
          alt=""
          width={1366}
          height={974}
          sizes="(max-width: 768px) 100vw, 600px"
          loading="eager"
          fetchPriority="high"
          className="hero-image"
        />
      </div>
    </div>
  );
}
