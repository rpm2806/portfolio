"use client";

import { useState } from "react";
import { clusters, ties } from "@/data/stack";

const round = (n: number) => Math.round(n * 10) / 10;

const stars = clusters.flatMap((c, k) =>
  c.items.map((name, i) => {
    const angle = (i / c.items.length) * Math.PI * 2 + k * 0.7;
    return {
      name,
      cluster: c.name,
      cx: c.x,
      cy: c.y,
      x: round(c.x + Math.cos(angle) * 138),
      y: round(c.y + Math.sin(angle) * 98),
    };
  }),
);
const star = (name: string) => stars.find((s) => s.name === name)!;

export default function Constellation() {
  const [active, setActive] = useState<string | null>(null);
  const linked = active
    ? ties.filter((t) => t.includes(active)).map((t) => (t[0] === active ? t[1] : t[0]))
    : [];
  const lit = (name: string) => !active || name === active || linked.includes(name);

  return (
    <div className="sky">
      <svg viewBox="0 0 1200 610" role="group" aria-label="Technologies, linked where I use them together">
        {ties.map(([from, to]) => {
          const a = star(from);
          const b = star(to);
          return (
            <path
              key={from + to}
              className={active === from || active === to ? "tie on" : "tie"}
              d={`M${a.x} ${a.y}Q${round((a.x + b.x) / 2)} ${round((a.y + b.y) / 2 - 46)} ${b.x} ${b.y}`}
            />
          );
        })}
        {stars.map((s) => (
          <path
            key={s.name}
            className={active === s.name ? "orbit on" : "orbit"}
            d={`M${s.cx} ${s.cy}L${s.x} ${s.y}`}
          />
        ))}
        {clusters.map((c) => (
          <text key={c.name} x={c.x} y={c.y} className="hub">
            {c.name === "AI and machine learning" ? (
              <>
                <tspan x={c.x} dy="-4">
                  AI and machine
                </tspan>
                <tspan x={c.x} dy="24">
                  learning
                </tspan>
              </>
            ) : (
              <tspan dy="6">{c.name}</tspan>
            )}
          </text>
        ))}
        {stars.map((s) => (
          <g
            key={s.name}
            role="button"
            tabIndex={0}
            data-hot
            aria-label={`${s.name}, ${s.cluster}`}
            className={`star${active === s.name ? " on" : ""}${lit(s.name) ? "" : " off"}`}
            onPointerEnter={() => setActive(s.name)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(s.name)}
            onBlur={() => setActive(null)}
          >
            <circle cx={s.x} cy={s.y} r="30" className="pad" />
            <circle cx={s.x} cy={s.y} r="6" />
            <text x={s.x} y={s.y - 15}>
              {s.name}
            </text>
          </g>
        ))}
      </svg>
      <p className="sky-read" aria-live="polite">
        {!active
          ? "Hover a technology to see what I use it with."
          : linked.length
            ? `${active} works with ${linked.join(", ")}`
            : `${active}, ${star(active).cluster.toLowerCase()}`}
      </p>
      <dl className="sky-list">
        {clusters.map((c) => (
          <div key={c.name}>
            <dt>{c.name}</dt>
            <dd>{c.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
