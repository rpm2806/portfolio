"use client";

import { useState } from "react";
import type { ComponentType } from "react";
import { motion } from "framer-motion";
import RouteDemo from "./RouteDemo";

const round = (n: number) => Math.round(n * 10) / 10;

const questions = [
  {
    q: "How do I work without attachment to results?",
    hits: [
      [93, "2.47"],
      [86, "2.40"],
      [137, "3.19"],
    ],
  },
  {
    q: "How can I calm a restless mind?",
    hits: [
      [258, "6.26"],
      [267, "6.35"],
      [266, "6.34"],
    ],
  },
  {
    q: "How do I control anger?",
    hits: [
      [266, "6.34"],
      [107, "2.61"],
      [258, "6.26"],
    ],
  },
] as const;

function Gita() {
  const [active, setActive] = useState(0);
  const perRow = 38;
  const spot = (i: number) => [14 + (i % perRow) * 15, 14 + Math.floor(i / perRow) * 15];
  const hits = questions[active].hits;

  return (
    <div className="pv">
      <svg
        viewBox="0 0 583 300"
        role="img"
        aria-label={`Verses found: ${hits.map((h) => h[1]).join(", ")}`}
      >
        {Array.from({ length: 701 }, (_, i) => {
          const [x, y] = spot(i);
          return <circle key={i} cx={x} cy={y} r="2.2" className="dot" />;
        })}
        {hits.map(([verse, ref], i) => {
          const [x, y] = spot(verse);
          const end = 150 + i * 140;
          return (
            <motion.g
              key={`${active}-${verse}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.18 }}
            >
              <path d={`M${x} ${y} C${x} 270 ${end} 210 ${end} 262`} className="beam" />
              <circle cx={x} cy={y} r="6" className="hit" />
              <text x={end} y="288" className="ref">
                {ref}
              </text>
            </motion.g>
          );
        })}
      </svg>
      <div className="chips" role="group" aria-label="Try a question">
        {questions.map((item, i) => (
          <button key={item.q} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {item.q}
          </button>
        ))}
      </div>
      <p className="cap">
        Each dot is a verse. These matches come from the app&apos;s keyword search.
      </p>
    </div>
  );
}

const words: [string, number, number, boolean][] = [
  ["love it", 395, 70, true],
  ["thank you", 436, 135, true],
  ["so proud", 330, 118, true],
  ["great day", 440, 215, true],
  ["hard work", 372, 178, true],
  ["hate this", 70, 110, false],
  ["so late", 150, 190, false],
  ["broken again", 82, 236, false],
  ["tired", 40, 278, false],
  ["worst", 135, 60, false],
];

function Sentiment() {
  const [active, setActive] = useState(0);
  const word = words[active];

  return (
    <div className="pv">
      <svg viewBox="0 0 560 300" role="group" aria-label="Words on either side of a decision line">
        <path d="M0 0H318L222 300H0Z" className="neg" />
        <path d="M318 0H560V300H222Z" className="posi" />
        <path d="M318 0L222 300" className="plane" />
        <path d="M358 0L262 300M278 0L182 300" className="margin" />
        {words.map(([text, x, y, good], i) => (
          <g
            key={text}
            tabIndex={0}
            role="button"
            aria-label={`${text}, ${good ? "positive" : "negative"}`}
            data-hot
            className={`word${good ? " good" : ""}${i === active ? " on" : ""}`}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <rect x={x - 8} y={y - 22} width={text.length * 9.5 + 34} height="34" />
            <circle cx={x + 4} cy={y - 5} r="5" />
            <text x={x + 17} y={y}>
              {text}
            </text>
          </g>
        ))}
      </svg>
      <p className="read" aria-live="polite">
        {`“${word[0]}” falls on the ${word[3] ? "positive" : "negative"} side.`}
      </p>
      <p className="cap">A drawing of how a linear SVM separates text, not live model output.</p>
    </div>
  );
}

const textLines = [190, 210, 176, 204, 150, 208, 196, 212, 168, 200, 186, 122];

function Documents() {
  const [active, setActive] = useState(1);

  return (
    <div className="pv">
      <svg viewBox="0 0 560 300" role="group" aria-label="A page split into overlapping chunks">
        <rect x="24" y="14" width="250" height="272" className="page" />
        {textLines.map((width, i) => (
          <rect
            key={i}
            x="44"
            y={34 + i * 20.5}
            width={width}
            height="8"
            className={i >= active * 3 && i <= active * 3 + 3 ? "line on" : "line"}
          />
        ))}
        {[0, 1, 2].map((c) => (
          <g
            key={c}
            className={c === active ? "chunk on" : "chunk"}
            role="button"
            tabIndex={0}
            aria-label={`Chunk ${c + 1}`}
            data-hot
            onPointerEnter={() => setActive(c)}
            onFocus={() => setActive(c)}
            onClick={() => setActive(c)}
          >
            <path d={`M274 ${65 + c * 61.5} C330 ${65 + c * 61.5} 320 ${62 + c * 88} 366 ${62 + c * 88}`} />
            <rect x="366" y={30 + c * 88} width="170" height="64" />
            <text x="384" y={57 + c * 88}>
              {`Chunk ${c + 1}`}
            </text>
            {Array.from({ length: 12 }, (_, i) => {
              const height = 6 + ((i * 7 + c * 5) % 11);
              return (
                <rect
                  key={i}
                  x={384 + i * 11.5}
                  y={round(82 + c * 88 - height)}
                  width="6"
                  height={height}
                  className="vec"
                />
              );
            })}
          </g>
        ))}
      </svg>
      <p className="read" aria-live="polite">
        {`Chunk ${active + 1} shares its edges with its neighbours, so context survives each cut.`}
      </p>
      <p className="cap">Simplified drawing of the splitting and embedding step.</p>
    </div>
  );
}

const scores: [string, number][] = [
  ["Random Forest", 0.994],
  ["Naive Bayes", 0.994],
  ["Decision Tree", 0.983],
  ["Linear SVM", 0.982],
  ["KNN", 0.979],
  ["Kernel SVM", 0.973],
  ["Logistic Regression", 0.964],
];

function Crop() {
  const [active, setActive] = useState(0);

  return (
    <div className="pv">
      <ul className="rank">
        {scores.map(([name, score], i) => (
          <li key={name} className={i === active ? "on" : ""} onPointerEnter={() => setActive(i)} data-hot>
            <span>{name}</span>
            <i>
              <motion.b
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: (score - 0.95) / 0.05 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.06 }}
              />
            </i>
            <span className="num">{score}</span>
          </li>
        ))}
      </ul>
      <p className="cap">Macro F1 from 5-fold cross-validation. Bars start at 0.95.</p>
    </div>
  );
}

const costs: Record<string, number[]> = {
  All: [1152805, 604575, 703282, 910416],
  North: [276073, 191877, 280951, 141571],
  South: [177691, 0, 100023, 228736],
  East: [215377, 679, 63487, 49951],
  West: [483664, 412019, 258821, 490158],
};

function Production() {
  const [region, setRegion] = useState("All");
  const max = Math.max(...costs[region]);

  return (
    <div className="pv">
      <div className="chips" role="group" aria-label="Region">
        {Object.keys(costs).map((name) => (
          <button key={name} type="button" aria-pressed={name === region} onClick={() => setRegion(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="cols">
        {["Automobiles", "Electronics", "Furniture", "Machinery"].map((product, i) => (
          <div key={product}>
            <span className="num">
              {`${Math.round(costs[region][i] / 1000).toLocaleString("en-IN")}K`}
            </span>
            <div>
              <motion.b
                initial={false}
                animate={{ scaleY: costs[region][i] / max }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
              />
            </div>
            <span>{product}</span>
          </div>
        ))}
      </div>
      <p className="cap">Total production cost by product, from the project&apos;s own dataset.</p>
    </div>
  );
}

const trend = Array.from({ length: 26 }, (_, i) =>
  round(150 - Math.sin(i * 0.55) * 38 - i * 2.1 - (i % 5) * 7),
);

function Walmart() {
  const [active, setActive] = useState(17);
  const line = trend.map((y, i) => `${i ? "L" : "M"}${round(20 + i * 20.8)} ${y}`).join("");

  return (
    <div className="pv">
      <svg
        viewBox="0 0 560 300"
        role="img"
        aria-label="Illustration of a sales trend"
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - box.left) / box.width) * 560;
          setActive(Math.max(0, Math.min(25, Math.round((x - 20) / 20.8))));
        }}
      >
        {trend.map((y, i) => (
          <rect
            key={i}
            x={round(14 + i * 20.8)}
            y={round(290 - (200 - y) * 0.55)}
            width="12"
            height={round((200 - y) * 0.55)}
            className={i === active ? "bar on" : "bar"}
          />
        ))}
        <path d={`${line}L540 200L20 200Z`} className="area" />
        <path d={line} className="trend" />
        <path d={`M${round(20 + active * 20.8)} 20V290`} className="cross" />
        <circle cx={round(20 + active * 20.8)} cy={trend[active]} r="7" className="hit" />
      </svg>
      <p className="cap">Illustration only, not Walmart figures.</p>
    </div>
  );
}

function Vriksh() {
  const [step, setStep] = useState(0);

  return (
    <div className="pv flowpv">
      <div className="gate">
        {["Recorded", "Approved", "Receipt saved"].map((name, i) => (
          <div key={name} className={i <= step ? "on" : ""}>
            <i />
            {name}
          </div>
        ))}
      </div>
      <button type="button" className="ghost" onClick={() => setStep((step + 1) % 3)}>
        {["Approve this contribution", "Save the receipt", "Start again"][step]}
      </button>
      <p className="cap">A simplified walk through the approval flow.</p>
    </div>
  );
}

const previews: Record<string, ComponentType> = {
  gita: Gita,
  sentiment: Sentiment,
  docs: Documents,
  crop: Crop,
  production: Production,
  walmart: Walmart,
  routewise: RouteDemo,
  vriksh: Vriksh,
};

export default function Preview({ id }: { id: string }) {
  const Demo = previews[id];
  return Demo ? <Demo /> : null;
}
