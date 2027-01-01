"use client";

import { useEffect, useRef } from "react";
import { PARTICLES, rig } from "./stage/rig";

/** Current time in India. */
export function Clock() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const update = () => {
      if (ref.current) ref.current.textContent = `${format.format(new Date())} in India`;
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return <span ref={ref} className="clock" />;
}

/** Live numbers from the 3D scene. */
export function Readouts() {
  const particles = useRef<HTMLElement>(null);
  const mix = useRef<HTMLElement>(null);
  const pointer = useRef<HTMLElement>(null);

  useEffect(() => {
    if (particles.current) {
      const count = innerWidth < 800 ? PARTICLES.small : PARTICLES.full;
      particles.current.textContent = count.toLocaleString("en-IN");
    }
    const move = (e: PointerEvent) => {
      if (pointer.current) {
        pointer.current.textContent = `${Math.round(e.clientX)}, ${Math.round(e.clientY)}`;
      }
    };
    const timer = setInterval(() => {
      if (mix.current) mix.current.textContent = `${Math.round(rig.mix * 100)}%`;
    }, 120);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      clearInterval(timer);
      removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <dl className="readouts" aria-hidden="true">
      <div>
        <dt>Particles</dt>
        <dd>
          <b ref={particles} />
        </dd>
      </div>
      <div>
        <dt>Turbine to network</dt>
        <dd>
          <b ref={mix}>0%</b>
        </dd>
      </div>
      <div>
        <dt>Pointer</dt>
        <dd>
          <b ref={pointer}>Move your mouse</b>
        </dd>
      </div>
    </dl>
  );
}

/** Counts up once when scrolled into view. */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1100);
        el.textContent = Math.round(to * (1 - Math.pow(1 - t, 3))) + suffix;
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, suffix]);

  return <span ref={ref}>{`${to}${suffix}`}</span>;
}
