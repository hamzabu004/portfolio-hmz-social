"use client";

import * as React from "react";

const SERVICES = [
  "Product Development",
  "Data Extraction",
  "Business Intelligence",
  "Process Automation",
  "Visual Intelligence",
  "HPC Solutions",
  "Technical Training",
];

const DEFAULT_PAUSE_MS = 1000;
const DEFAULT_MOVE_MS = 400;

type ServicesMarqueeProps = {
  pauseMs?: number;
  moveMs?: number;
};

export function ServicesMarquee({ pauseMs = DEFAULT_PAUSE_MS, moveMs = DEFAULT_MOVE_MS }: ServicesMarqueeProps) {
  const loopedServices = [...SERVICES, ...SERVICES];
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [itemHeight, setItemHeight] = React.useState(0);
  const [offset, setOffset] = React.useState(0);
  const [isAnimating, setIsAnimating] = React.useState(true);
  const [isPaused, setIsPaused] = React.useState(false);
  const [reduceMotion, setReduceMotion] = React.useState(false);
  const indexRef = React.useRef(0);
  const timeoutRef = React.useRef<number | null>(null);
  const phaseRef = React.useRef<"pause" | "move">("pause");

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    const updateHeight = () => {
      const item = trackRef.current?.querySelector<HTMLElement>("[data-item='primary']");
      if (!item) {
        return;
      }

      const nextHeight = item.getBoundingClientRect().height;
      setItemHeight(nextHeight);
      setOffset(indexRef.current * nextHeight);
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);

    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  React.useEffect(() => {
    if (!reduceMotion) {
      return;
    }

    const id = window.setTimeout(() => {
      setIsAnimating(false);
      setOffset(0);
    }, 0);

    return () => window.clearTimeout(id);
  }, [reduceMotion]);

  React.useEffect(() => {
    if (reduceMotion) {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      return;
    }

    if (!itemHeight || isPaused) {
      return;
    }

    const clearTimer = () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };

    const schedule = () => {
      clearTimer();

      const delay = phaseRef.current === "pause" ? pauseMs : moveMs;
      timeoutRef.current = window.setTimeout(() => {
        if (phaseRef.current === "pause") {
          indexRef.current += 1;
          setIsAnimating(true);
          setOffset(indexRef.current * itemHeight);
          phaseRef.current = "move";
        } else {
          if (indexRef.current >= SERVICES.length) {
            setIsAnimating(false);
            indexRef.current = 0;
            setOffset(0);
            requestAnimationFrame(() => setIsAnimating(true));
          }
          phaseRef.current = "pause";
        }

        schedule();
      }, delay);
    };

    schedule();

    return clearTimer;
  }, [itemHeight, isPaused, reduceMotion, pauseMs, moveMs]);

  return (
    <div
      className="services-marquee"
      aria-label="Services provided"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="services-marquee__viewport">
        <div
          ref={trackRef}
          className="services-marquee__track"
          style={{
            transform: `translateY(-${offset}px)`,
            transition: isAnimating ? `transform ${moveMs}ms ease` : "none",
          }}
        >
          {loopedServices.map((service, index) => {
            const duplicate = index >= SERVICES.length;

            return (
              <div
                key={`${service}-${index}`}
                data-item={duplicate ? "duplicate" : "primary"}
                aria-hidden={duplicate}
                className={duplicate ? "services-marquee__item services-marquee__item--duplicate" : "services-marquee__item"}
              >
                {service}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
