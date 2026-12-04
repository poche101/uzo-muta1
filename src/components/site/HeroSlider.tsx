import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { ActionLink } from "@/components/site/SiteLayout";
import heroImage from "@/assets/stem-hero.jpg";
import roboticsImage from "@/assets/stem-robotics.jpg";
import discoveryImage from "@/assets/stem-discovery.jpg";

const SLIDE_MS = 6500;

type Slide = {
  eyebrow: string;
  title: string;
  dek: string;
  image: string;
  position: string;
  primary: { to: "/programs" | "/register" | "/birthday-parties"; label: string };
  secondary: { to: "/about" | "/events" | "/gallery"; label: string };
  note?: boolean;
};

const slides: Slide[] = [
  {
    eyebrow: "A hands-on path to learn",
    title: "Uzo Muta STEM",
    dek: "Curiosity grows when young learners can ask, make, test and try again. Find a STEM experience that makes room for all of it.",
    image: heroImage,
    position: "62% 48%",
    primary: { to: "/programs", label: "Explore programs" },
    secondary: { to: "/about", label: "Get to know us" },
    note: true,
  },
  {
    eyebrow: "Build it, test it, improve it",
    title: "Ideas that start to move",
    dek: "From gears to wheels, young engineers turn a first sketch into something that works—and learn from every new attempt.",
    image: roboticsImage,
    position: "58% 50%",
    primary: { to: "/register", label: "Join a program" },
    secondary: { to: "/gallery", label: "See the gallery" },
  },
  {
    eyebrow: "Look a little closer",
    title: "Wonder, put to the test",
    dek: "Colourful experiments, big questions and plenty of room to discover what happens next—together.",
    image: discoveryImage,
    position: "60% 45%",
    primary: { to: "/birthday-parties", label: "Plan a STEM party" },
    secondary: { to: "/events", label: "Upcoming events" },
  },
];

function stateFor(index: number, active: number, previous: number | null) {
  if (index === active) return "active";
  if (index === previous) return "prev";
  return "idle";
}

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStart = useRef<number | null>(null);
  const clearPrev = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const goTo = useCallback(
    (next: number, dir: 1 | -1) => {
      if (next === active) return;
      setDirection(dir);
      setPrevious(active);
      setActive(next);
      if (clearPrev.current) clearTimeout(clearPrev.current);
      clearPrev.current = setTimeout(() => setPrevious(null), 1100);
    },
    [active],
  );

  const next = useCallback(() => goTo((active + 1) % slides.length, 1), [active, goTo]);
  const prev = useCallback(() => goTo((active - 1 + slides.length) % slides.length, -1), [active, goTo]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = setTimeout(next, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [active, paused, reducedMotion, next]);

  useEffect(
    () => () => {
      if (clearPrev.current) clearTimeout(clearPrev.current);
    },
    [],
  );

  return (
    <section
      className="home-hero"
      aria-roledescription="carousel"
      aria-label="Uzo Muta STEM highlights"
      style={{ "--dir": direction } as CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const delta = event.changedTouches[0].clientX - touchStart.current;
        touchStart.current = null;
        if (Math.abs(delta) > 48) (delta < 0 ? next : prev)();
      }}
    >
      <div className="hero-media" aria-hidden="true">
        {slides.map((slide, index) => (
          <div className="hero-media__item" data-state={stateFor(index, active, previous)} key={slide.title}>
            <img src={slide.image} alt="" style={{ objectPosition: slide.position }} />
          </div>
        ))}
      </div>

      <div className="home-hero__inner">
        <div className="hero-slides" aria-live={paused ? "polite" : "off"}>
          {slides.map((slide, index) => {
            const state = stateFor(index, active, previous);
            const Heading = index === 0 ? "h1" : "h2";
            return (
              <div
                className="hero-slide"
                data-state={state}
                key={slide.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${slides.length}`}
                aria-hidden={state !== "active"}
              >
                <div className="home-hero__copy">
                  <p className="eyebrow hero-reveal" style={{ "--i": 0 } as CSSProperties}>{slide.eyebrow}</p>
                  <Heading className="hero-title hero-reveal" style={{ "--i": 1 } as CSSProperties}>{slide.title}</Heading>
                  <p className="home-hero__dek hero-reveal" style={{ "--i": 2 } as CSSProperties}>{slide.dek}</p>
                  <div className="home-hero__actions hero-reveal" style={{ "--i": 3 } as CSSProperties}>
                    <ActionLink to={slide.primary.to}>{slide.primary.label}</ActionLink>
                    <Link className="hero-secondary-link" to={slide.secondary.to}>
                      {slide.secondary.label} <ArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                  {slide.note ? (
                    <p className="home-hero__note hero-reveal" style={{ "--i": 4 } as CSSProperties}>
                      <strong>Uzo Muta</strong> means “Path to Learn.”
                    </p>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        <div className="hero-controls">
          <div className="hero-dots" role="tablist" aria-label="Choose a slide">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Go to slide ${index + 1}`}
                className="hero-dot"
                data-active={index === active}
                data-running={index === active && !paused && !reducedMotion}
                onClick={() => goTo(index, index > active ? 1 : -1)}
              >
                <span className="hero-dot__fill" style={{ animationDuration: `${SLIDE_MS}ms` }} />
              </button>
            ))}
          </div>
          <span className="hero-counter" aria-hidden="true">
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <div className="hero-arrows">
            <button type="button" className="hero-arrow" onClick={prev} aria-label="Previous slide">
              <ArrowLeft aria-hidden="true" />
            </button>
            <button type="button" className="hero-arrow" onClick={next} aria-label="Next slide">
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
