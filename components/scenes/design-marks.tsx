import type { ReactNode } from "react";
import { Rect, T, ink, line, paper, muted } from "./drawing";

export const plum = "#604683",
  lilac = "#eae3f4";

export function BoxLabel({
  x,
  y,
  w,
  h = 28,
  children,
  fill = paper,
  stroke = line,
  color = ink,
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  children: ReactNode;
  fill?: string;
  stroke?: string;
  color?: string;
  dashed?: boolean;
}) {
  return (
    <g>
      <Rect x={x} y={y} w={w} h={h} r={3} fill={fill} stroke={stroke} dashed={dashed} />
      <T x={x + w / 2} y={y + h / 2 + 4} align="middle" size={12} color={color}>
        {children}
      </T>
    </g>
  );
}
export function Caption({ children, color = muted }: { children: ReactNode; color?: string }) {
  return (
    <T x={20} y={166} size={12} color={color}>
      {children}
    </T>
  );
}
