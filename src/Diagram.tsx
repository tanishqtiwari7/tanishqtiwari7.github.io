import type { System } from "./data";

const W = 640;
const H = 360;
const NODE_W = 92;
const NODE_H = 34;

// Draws a system as boxes and curves. Every label comes from data.ts.
export default function Diagram({ system, compact = false }: { system: System; compact?: boolean }) {
  const cols = Math.max(...system.nodes.map((n) => n.col)) + 1;
  const rows = Math.max(...system.nodes.map((n) => n.row)) + 1;
  const stepX = (W - 80 - NODE_W) / Math.max(cols - 1, 1);
  const stepY = rows > 1 ? 100 : 0;
  const top = (H - (rows - 1) * stepY) / 2;
  const at = new Map(
    system.nodes.map((n) => [n.id, { x: 40 + n.col * stepX + NODE_W / 2, y: top + n.row * stepY }]),
  );

  return (
    <svg className="diagram" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Flow diagram: ${system.title}`}>
      <defs>
        <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="currentColor" opacity=".18" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#dots)" />
      {system.edges.map(([from, to, kind], i) => {
        const a = at.get(from)!;
        const b = at.get(to)!;
        const x1 = a.x + NODE_W / 2;
        const x2 = b.x - NODE_W / 2;
        const mid = (x1 + x2) / 2;
        const d = `M${x1} ${a.y} C${mid} ${a.y} ${mid} ${b.y} ${x2} ${b.y}`;
        return <path key={i} d={d} className={`edge ${kind ?? ""}`} style={{ animationDelay: `${i * 0.18}s` }} />;
      })}
      {system.nodes.map((n) => {
        const p = at.get(n.id)!;
        return (
          <g key={n.id} transform={`translate(${p.x - NODE_W / 2} ${p.y - NODE_H / 2})`} className={n.accent ? "node accent" : "node"}>
            <rect width={NODE_W} height={NODE_H} rx="6" />
            <text x={NODE_W / 2} y={NODE_H / 2 + 4} textAnchor="middle" fontSize={compact ? 12 : 11.5}>
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
