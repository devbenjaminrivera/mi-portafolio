"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const STAGGER = 70;
const MAX_STEPS = 4; // para que nada espere demasiado al saltar desde el menú

/**
 * Hace aparecer los elementos al bajar por la página:
 *  - data-reveal: el elemento aparece subiendo
 *  - data-reveal-list: cada hijo aparece, uno después del otro
 *  - data-reveal-line: además se dibuja la línea superior (::before) de cada hijo
 *  - data-reveal-pop: el elemento (dentro de un hijo) crece al aparecer
 *
 * Solo se ocultan los elementos que aún están bajo la pantalla y solo si hay
 * JavaScript, así que el contenido nunca depende de la animación para verse.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations = new Map<Element, Animation[]>();

    const targets = document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-list] > *");
    for (const el of targets) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue;

      const prepare = (node: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) => {
        const animation = node.animate(keyframes, { easing: EASE, fill: "backwards", ...options });
        animation.pause();
        return animation;
      };

      // "translate" y "scale" no chocan con el "transform" que usan los :hover
      const list = [
        prepare(el, [{ opacity: 0, translate: "0 28px" }, { opacity: 1, translate: "0 0" }], { duration: 650 }),
      ];
      if (el.parentElement?.hasAttribute("data-reveal-line")) {
        list.push(prepare(el, [{ scale: "0 1" }, { scale: "1 1" }], { duration: 900, pseudoElement: "::before" }));
      }
      const pop = el.querySelector("[data-reveal-pop]");
      if (pop) {
        list.push(
          prepare(pop, [{ scale: "0.4", rotate: "-25deg" }, { scale: "1", rotate: "0deg" }], {
            duration: 800,
            easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          }),
        );
      }
      animations.set(el, list);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            for (const animation of animations.get(entry.target) ?? []) {
              animation.effect?.updateTiming({ delay: Math.min(i, MAX_STEPS) * STAGGER });
              animation.play();
            }
            observer.unobserve(entry.target);
            animations.delete(entry.target);
          });

        // Al bajar muy rápido hay elementos que nunca se detectan: se muestran sin animar
        for (const [el, list] of animations) {
          if (el.getBoundingClientRect().bottom > 0) continue;
          list.forEach((animation) => animation.cancel());
          observer.unobserve(el);
          animations.delete(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of animations.keys()) observer.observe(el);

    return () => {
      observer.disconnect();
      animations.forEach((list) => list.forEach((animation) => animation.cancel()));
    };
  }, [pathname]);

  return null;
}
