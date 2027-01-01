"use client";

import { useEffect, useState } from "react";

const nodes: Record<string, [number, number]> = {
  A: [50, 150],
  B: [160, 55],
  C: [165, 235],
  D: [285, 125],
  E: [300, 262],
  F: [410, 50],
  G: [430, 190],
  H: [545, 120],
};
const edges: [string, string, number][] = [
  ["A", "B", 4],
  ["A", "C", 2],
  ["B", "D", 5],
  ["C", "D", 8],
  ["C", "E", 10],
  ["B", "F", 11],
  ["D", "F", 3],
  ["D", "G", 6],
  ["E", "G", 2],
  ["F", "H", 7],
  ["G", "H", 3],
];

function dijkstra(start: string) {
  const names = Object.keys(nodes);
  const dist: Record<string, number> = Object.fromEntries(names.map((n) => [n, Infinity]));
  const parent: Record<string, string> = {};
  const order: string[] = [];
  dist[start] = 0;
  while (order.length < names.length) {
    const next = names.filter((n) => !order.includes(n)).sort((a, b) => dist[a] - dist[b])[0];
    order.push(next);
    for (const [a, b, cost] of edges) {
      const other = a === next ? b : b === next ? a : null;
      if (other && dist[next] + cost < dist[other]) {
        dist[other] = dist[next] + cost;
        parent[other] = next;
      }
    }
  }
  return { dist, parent, order };
}

const { dist, parent, order } = dijkstra("A");

export default function RouteDemo() {
  const [target, setTarget] = useState("H");
  const [step, setStep] = useState(order.length);
  const needed = order.indexOf(target) + 1;
  const done = step >= needed;

  useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setStep(step + 1), 260);
    return () => clearTimeout(timer);
  }, [step, done]);

  const route = [target];
  while (parent[route[0]]) route.unshift(parent[route[0]]);
  const settled = order.slice(0, Math.min(step, needed));

  const onRoute = (a: string, b: string) => {
    const i = route.indexOf(a);
    const j = route.indexOf(b);
    return done && i >= 0 && j >= 0 && Math.abs(i - j) === 1;
  };
  const choose = (name: string) => {
    if (name === "A") return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTarget(name);
    setStep(still ? order.length : 0);
  };

  return (
    <div className="demo">
      <svg
        viewBox="0 0 595 310"
        role="group"
        aria-label="Weighted graph. Choose a node to find the shortest route from A."
      >
        {edges.map(([a, b, cost]) => {
          const [x1, y1] = nodes[a];
          const [x2, y2] = nodes[b];
          return (
            <g key={a + b}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} className={onRoute(a, b) ? "edge on" : "edge"} />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 8} className="weight">
                {cost}
              </text>
            </g>
          );
        })}
        {Object.entries(nodes).map(([name, [x, y]]) => (
          <g
            key={name}
            className={`node${settled.includes(name) ? " seen" : ""}${done && route.includes(name) ? " on" : ""}`}
            role="button"
            tabIndex={name === "A" ? -1 : 0}
            aria-label={name === "A" ? "Start, A" : `Route to ${name}`}
            onClick={() => choose(name)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                choose(name);
              }
            }}
          >
            <circle cx={x} cy={y} r="21" />
            <text x={x} y={y + 6}>
              {name}
            </text>
          </g>
        ))}
      </svg>
      <p className="demo-read" aria-live="polite">
        {done
          ? `Shortest route: ${route.join(", ")}. Total cost ${dist[target]}, ${needed} nodes settled.`
          : `Searching, ${settled.length} nodes settled.`}
      </p>
      <p className="demo-note">
        Click any node to run Dijkstra from A. This is a small in-page demo. The full app runs the search
        in C++.
      </p>
    </div>
  );
}
