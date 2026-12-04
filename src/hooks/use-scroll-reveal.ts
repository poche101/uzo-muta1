import { useEffect, useLayoutEffect } from "react";

// useLayoutEffect warns during SSR; this keeps the "mark before first paint" behaviour on the client only.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type RevealRule = { selector: string; variant: "up" | "zoom" | "fade" | "left" | "right" };

// Everything that should glide into view as the visitor scrolls. Add a class here to opt in.
const revealRules: RevealRule[] = [
  { selector: ".section-heading__copy", variant: "up" },
  { selector: ".home-ribbon__item", variant: "up" },
  { selector: ".program-card", variant: "up" },
  { selector: ".steps-grid article", variant: "up" },
  { selector: ".story-image", variant: "left" },
  { selector: ".story-copy", variant: "right" },
  { selector: ".callout-band", variant: "zoom" },
  { selector: ".note-card", variant: "up" },
  { selector: ".photo-tile", variant: "zoom" },
  { selector: ".event-list__item", variant: "up" },
  { selector: ".faq-item", variant: "up" },
  { selector: ".lead-form", variant: "up" },
  { selector: ".contact-list", variant: "up" },
  { selector: ".site-footer__inner > *", variant: "fade" },
];

const STAGGER_MS = 90;
const MAX_STAGGER_STEPS = 5;

/**
 * Scroll-triggered reveal. Elements that start below the fold are hidden and then animated in
 * once they enter the viewport; anything already on screen keeps its normal entrance so there
 * is never a blank flash. Skipped entirely for visitors who prefer reduced motion, and the page
 * stays fully visible if JavaScript or IntersectionObserver is unavailable.
 */
export function useScrollReveal(routeKey: string) {
  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const viewportBottom = window.innerHeight * 0.94;
    const pending: HTMLElement[] = [];

    for (const rule of revealRules) {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>(rule.selector));
      const siblingCounts = new Map<Element, number>();

      for (const node of nodes) {
        if (node.getBoundingClientRect().top < viewportBottom) continue;
        const parent = node.parentElement;
        const index = parent ? (siblingCounts.get(parent) ?? 0) : 0;
        if (parent) siblingCounts.set(parent, index + 1);

        node.setAttribute("data-reveal", rule.variant);
        node.style.setProperty(
          "--reveal-delay",
          `${Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS}ms`,
        );
        pending.push(node);
      }
    }

    if (pending.length === 0) return;
    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    pending.forEach((node) => observer.observe(node));

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
      for (const node of pending) {
        node.removeAttribute("data-reveal");
        node.classList.remove("is-revealed");
        node.style.removeProperty("--reveal-delay");
      }
    };
  }, [routeKey]);
}

/** Adds data-scrolled to the header once the page leaves the top, for a softer, condensed bar. */
export function useHeaderScrollState(onChange: (scrolled: boolean) => void) {
  useEffect(() => {
    let last = window.scrollY > 8;
    onChange(last);
    let frame = 0;

    const update = () => {
      frame = 0;
      const next = window.scrollY > 8;
      if (next !== last) {
        last = next;
        onChange(next);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [onChange]);
}
