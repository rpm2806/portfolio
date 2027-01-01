const round = (n: number) => Math.round(n * 10) / 10;
const TAU = Math.PI * 2;

const signal = Array.from({ length: 41 }, (_, i) => {
  const x = i * 4;
  const y = Math.sin((x / 40) * TAU) * 22 + Math.sin((x / 13) * TAU) * 8;
  return `${i ? "L" : "M"}${x} ${round(y)}`;
}).join("");

const spectrum = [18, 96, 26, 52, 16, 34, 12, 22, 10];
/** x position, number of blades, half height */
const discs = [
  [210, 9, 62],
  [275, 11, 84],
  [340, 13, 104],
  [405, 9, 70],
];

export default function MachineDiagram() {
  return (
    <svg
      viewBox="0 0 1200 500"
      className="blue"
      role="img"
      aria-label="Diagram: sensors on a rotating machine feed a signal to a model, which raises an early warning."
    >
      <g className="draw">
        <path d="M60 240H560M60 260H560" />
        <path d="M110 205H150V295H110ZM470 205H510V295H470Z" />
        <path d="M95 295H165V330H95ZM455 295H525V330H455Z" />
        {discs.map(([x, blades, half]) => (
          <g key={x}>
            <path d={`M${x - 13} ${250 - half}V${250 + half}M${x + 13} ${250 - half}V${250 + half + 9}`} />
            {Array.from({ length: blades }, (_, i) => {
              const y = round(250 - half + (i * 2 * half) / (blades - 1));
              return <path key={i} d={`M${x - 13} ${y}L${x + 13} ${round(y + 9)}`} />;
            })}
          </g>
        ))}
        <path d="M180 120H435V390H180Z" className="dash" />
      </g>
      <g className="stream">
        <path d="M130 205V80H690" />
        <path d="M490 205V110H690" />
        <path d="M850 95H905" />
        <path d="M1030 180V262" />
        <path d="M940 340H830" />
      </g>
      <circle cx="130" cy="205" r="7" className="sensor" />
      <circle cx="490" cy="205" r="7" className="sensor" />
      <g className="draw">
        <path d="M690 40H850V150H690Z" />
        <path d={signal} transform="translate(690 95)" className="ink" />
        <path d="M905 30H1155V180H905Z" />
        {spectrum.map((h, i) => (
          <path key={i} d={`M${930 + i * 25} 165V${165 - h}`} className="ink thick" />
        ))}
        <path d="M940 262H1120V418H940Z" />
        {[0, 1, 2].flatMap((a) =>
          [0, 1].map((b) => (
            <path key={`${a}${b}`} d={`M975 ${300 + a * 40}L1085 ${320 + b * 40}`} className="ink" />
          )),
        )}
        {[0, 1, 2].map((a) => (
          <circle key={a} cx="975" cy={300 + a * 40} r="8" />
        ))}
        {[0, 1].map((b) => (
          <circle key={b} cx="1085" cy={320 + b * 40} r="8" />
        ))}
        <path d="M640 300H830V380H640Z" />
      </g>
      <g className="tag">
        <text x="300" y="425">
          Rotor on two bearings
        </text>
        <text x="770" y="180">
          Vibration over time
        </text>
        <text x="1030" y="210">
          Frequency spectrum
        </text>
        <text x="1030" y="448">
          Model
        </text>
        <text x="735" y="347" className="warn">
          Early warning
        </text>
      </g>
    </svg>
  );
}
