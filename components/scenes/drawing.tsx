import type { CSSProperties, ReactNode } from "react";

export type Phase = 0 | 1 | 2;
export type SceneProps = { step: Phase };

/** Draw the element at its final coordinates. Motion only illustrates how it got there. */
export function MoveFrom({
  x = 0,
  y = 0,
  cells,
  children,
}: {
  x?: number;
  y?: number;
  cells?: number;
  children: ReactNode;
}) {
  if (!x && !y) return <>{children}</>;
  const style = {
    "--from-x": x + "px",
    "--from-y": y + "px",
    "--motion-curve": cells ? "steps(" + cells + ", end)" : "ease-out",
  } as CSSProperties;
  return (
    <g className="scene-move" style={style}>
      {children}
    </g>
  );
}

export const ink = "#203848",
  muted = "#526571",
  line = "#a9b6b6",
  paper = "#fffef9";
export const blue = "#264eaa",
  sky = "#e1eafc",
  green = "#216452",
  mint = "#dcefe3";
export const rust = "#9a432e",
  peach = "#fbe4d8",
  fog = "#eff2ec";

type Point = { x: number; y: number };
export function T({
  x,
  y,
  children,
  size = 13,
  color = ink,
  align = "start",
  mono = false,
  bold = false,
}: Point & {
  children: ReactNode;
  size?: number;
  color?: string;
  align?: "start" | "middle" | "end";
  mono?: boolean;
  bold?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={align}
      fill={color}
      fontSize={size}
      fontFamily={mono ? "var(--mono), monospace" : "var(--sans), sans-serif"}
      fontWeight={bold ? 650 : 480}
    >
      {children}
    </text>
  );
}

export function Rect({
  x,
  y,
  w,
  h,
  fill = paper,
  stroke = line,
  r = 3,
  dashed = false,
}: Point & { w: number; h: number; fill?: string; stroke?: string; r?: number; dashed?: boolean }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      fill={fill}
      stroke={stroke}
      strokeWidth="1.4"
      strokeDasharray={dashed ? "4 4" : undefined}
    />
  );
}

export function Wire({
  d,
  color = line,
  dashed = false,
  draw = false,
  width = 2,
}: {
  d: string;
  color?: string;
  dashed?: boolean;
  draw?: boolean;
  width?: number;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dashed ? "4 4" : undefined}
      pathLength={draw ? 1 : undefined}
      className={draw ? "scene-draw" : undefined}
    />
  );
}

export function Arrow({
  x,
  y,
  toX,
  toY,
  color = blue,
  dashed = false,
  draw = false,
}: Point & { toX: number; toY: number; color?: string; dashed?: boolean; draw?: boolean }) {
  const angle = (Math.atan2(toY - y, toX - x) * 180) / Math.PI;
  return (
    <g>
      <Wire d={`M${x} ${y} L${toX} ${toY}`} color={color} dashed={dashed} draw={draw} />
      <path
        transform={`translate(${toX} ${toY}) rotate(${angle})`}
        d="M-6 -3.4L0 0L-6 3.4"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function Dot({
  x,
  y,
  radius = 5,
  fill = blue,
  stroke = fill,
}: Point & { radius?: number; fill?: string; stroke?: string }) {
  return <circle cx={x} cy={y} r={radius} fill={fill} stroke={stroke} strokeWidth="1.5" />;
}

export function Check({ x, y, color = green }: Point & { color?: string }) {
  return <Wire d={`M${x - 5} ${y}l3.5 3.5 7-8`} color={color} width={2.4} draw />;
}

export function Cross({ x, y, color = rust }: Point & { color?: string }) {
  return <Wire d={`M${x - 4} ${y - 4}l8 8m0-8-8 8`} color={color} width={2.2} />;
}

export function Tag({
  x,
  y,
  w,
  children,
  tone = blue,
}: Point & { w: number; children: ReactNode; tone?: string }) {
  const fill = tone === green ? mint : tone === rust ? peach : tone === muted ? fog : sky;
  return (
    <g>
      <Rect x={x} y={y} w={w} h={22} r={11} fill={fill} stroke={tone} />
      <T x={x + w / 2} y={y + 15.5} align="middle" size={11} bold color={tone}>
        {children}
      </T>
    </g>
  );
}
