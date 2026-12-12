import {
  Arrow,
  Dot,
  MoveFrom,
  Rect,
  T,
  Wire,
  ink,
  paper,
  line,
  blue,
  muted,
  mint,
  sky,
  peach,
  rust,
  green,
  fog,
} from "./drawing";
import type { ReactNode } from "react";
export {
  Arrow,
  Dot,
  MoveFrom,
  Rect,
  T,
  Wire,
  ink,
  paper,
  line,
  blue,
  muted,
  mint,
  sky,
  peach,
  rust,
  green,
  fog,
};
export const rose = "#953552",
  teal = "#096372",
  blush = "#fae1ea",
  ice = "#d8f0f0";
export function tint(tone: string) {
  return tone === rose
    ? blush
    : tone === teal
      ? ice
      : tone === green
        ? mint
        : tone === blue
          ? sky
          : tone === rust
            ? peach
            : tone === muted
              ? fog
              : paper;
}
export function label(x: number, y: number, text: ReactNode, color = ink, size = 12) {
  return (
    <T x={x} y={y} align="middle" size={size} color={color} bold>
      {text}
    </T>
  );
}
export function box(x: number, y: number, w: number, text: ReactNode, tone = ink, h = 29) {
  return (
    <g>
      <Rect
        x={x - w / 2}
        y={y - h / 2}
        w={w}
        h={h}
        fill={tint(tone)}
        stroke={tone === ink ? line : tone}
        r={5}
      />
      {label(x, y + 4, text, tone)}
    </g>
  );
}
export function arrow(
  x: number,
  y: number,
  toX: number,
  toY: number,
  color = teal,
  dashed = false,
) {
  return <Arrow x={x} y={y} toX={toX} toY={toY} color={color} dashed={dashed} draw={!dashed} />;
}
export function caption(text: string, tone = muted) {
  return <>{label(200, 166, text, tone, 12)}</>;
}
export function circle(x: number, y: number, r: number, text: string, tone = teal) {
  return (
    <g>
      <Dot x={x} y={y} radius={r} fill={tint(tone)} stroke={tone} />
      {label(x, y + 4, text, tone)}
    </g>
  );
}
export function strip(names: string[], x: number, y: number, w: number, colors: string[], h = 28) {
  const size = w / names.length;
  return (
    <g>
      {names.map((name, i) => (
        <g key={i}>{box(x + (i + 0.5) * size, y, size - 5, name, colors[i] ?? ink, h)}</g>
      ))}
    </g>
  );
}
export function cursor(x: number, y: number, tone = rose) {
  return (
    <MoveFrom y={-7}>
      <path d={`M${x - 6} ${y}h12l-6 8Z`} fill={tone} />
    </MoveFrom>
  );
}
export function axis(x = 44, y = 125, w = 316, h = 104) {
  return <Wire d={`M${x} ${y - h}v${h}h${w}`} color={muted} width={1.5} />;
}
export function bars(
  names: string[],
  values: number[],
  notes: string[],
  colors: string[],
  y = 40,
  spacing = 39,
) {
  return (
    <g>
      {names.map((s, i) => (
        <g key={i} transform={`translate(0 ${y + i * spacing})`}>
          <T x={85} y={4} align="end" bold size={12}>
            {s}
          </T>
          <Rect x={98} y={-9} w={205} h={18} fill={fog} stroke={fog} />
          {values[i] > 0 && (
            <Rect x={98} y={-9} w={205 * values[i]} h={18} fill={colors[i]} stroke={colors[i]} />
          )}
          <T x={315} y={4} bold size={12} color={colors[i]}>
            {notes[i]}
          </T>
        </g>
      ))}
    </g>
  );
}
