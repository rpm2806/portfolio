"use client";

import { Component, lazy, Suspense, useEffect, useState } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { rig } from "./rig";

const Scene = lazy(() => import("./Scene"));

/** The page works without the 3D scene, so a WebGL failure just hides it. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/** Fixed 3D backdrop, smooth scrolling and every scroll-driven animation. */
export default function Stage() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(hasWebGL()), 60);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -70 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.to(rig, { dim: 1, duration: 0.6, delay: 0.4 });
      gsap.to(rig, { mix: 1, duration: 2.2, delay: 1.5, ease: "power2.inOut" });
      gsap.to(".hero-inner", {
        yPercent: -14,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "40% top", end: "bottom top", scrub: true },
      });

      ScrollTrigger.create({
        trigger: ".hero",
        start: "65% top",
        onEnter: () => {
          rig.dim = 0;
        },
        onLeaveBack: () => {
          rig.dim = 1;
          rig.mix = 1;
          rig.side = 1;
        },
      });
      ScrollTrigger.create({
        trigger: "#mindset",
        start: "top 75%",
        end: "bottom 35%",
        onToggle: (self) => {
          rig.dim = self.isActive ? 0.5 : 0;
        },
        onUpdate: (self) => {
          rig.mix = gsap.utils.clamp(0, 1, (self.progress - 0.25) * 2.4);
          rig.side = 1;
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 60%", scrub: true },
          },
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        gsap.fromTo(
          el,
          { xPercent: 5 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    const refresh = setTimeout(() => ScrollTrigger.refresh(), 800);
    return () => {
      clearTimeout(refresh);
      context.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="stage" aria-hidden="true">
      {ready && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
