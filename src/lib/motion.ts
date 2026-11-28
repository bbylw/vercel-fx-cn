import { useEffect } from "react";

export function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );

  const nodes = document.querySelectorAll(".reveal:not(.is-visible)");
  nodes.forEach((n) => observer.observe(n));
  return () => observer.disconnect();
}

export function useReveal() {
  useEffect(() => initReveal(), []);
}
