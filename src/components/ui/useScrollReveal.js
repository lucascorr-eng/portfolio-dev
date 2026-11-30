import { useEffect, useRef } from "react";

export function useScrollReveal({ selector, stagger = 0 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const root = ref.current;
    const targets = selector ? root.querySelectorAll(selector) : [root];
    const observer = new IntersectionObserver((entries) => {
      let delay = 0;

      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < 0.15) continue;

        if (target.dataset.reveal === "pending") {
          target.style.setProperty("--scroll-reveal-delay", `${delay}ms`);
          target.dataset.reveal = "visible";
          delay += stagger;
        }
        observer.unobserve(target);
      }
    }, { threshold: 0.15 });

    for (const target of targets) {
      if (target.contains(document.activeElement)) continue;
      target.dataset.reveal = "pending";
      observer.observe(target);
    }

    return () => observer.disconnect();
  }, [selector, stagger]);

  return ref;
}
