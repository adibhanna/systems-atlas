import type { DesignNode, DesignTopology } from "./design-topologies";

type Point = { x: number; y: number };
type PlacedNode = DesignNode & Point;
type Route = { points: Point[]; badge: Point };
type Box = { x: number; y: number; w: number; h: number };
export type DiagramLayout = ReturnType<typeof layoutDiagram>;

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
function between(a: Point, b: Point, fraction: number): Point {
  return { x: a.x + (b.x - a.x) * fraction, y: a.y + (b.y - a.y) * fraction };
}
function pointOnLine(point: Point, a: Point, b: Point) {
  const dx = b.x - a.x,
    dy = b.y - a.y;
  const t = ((point.x - a.x) * dx + (point.y - a.y) * dy) / (dx * dx + dy * dy);
  return distance(point, between(a, b, Math.max(0, Math.min(1, t))));
}
function samples(points: Point[], spacing: number) {
  const result: Point[] = [];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i];
    const count = Math.max(1, Math.ceil(distance(a, b) / spacing));
    for (let j = 0; j < count; j++) result.push(between(a, b, j / count));
  }
  return [...result, points[points.length - 1]];
}
function trimToNodes(raw: Point[], halfWidth: number, halfHeight: number) {
  const points = raw.filter((p, i) => i === 0 || distance(p, raw[i - 1]) > 0.1);
  // A collinear waypoint inside the source or destination would put an arrow inside a node.
  const simple = points.filter((p, i) => {
    if (!i || i === points.length - 1) return true;
    const before = points[i - 1],
      after = points[i + 1];
    return (p.x - before.x) * (after.y - p.y) !== (p.y - before.y) * (after.x - p.x);
  });
  function port(a: Point, b: Point) {
    const t = Math.min(
      (halfWidth + 3) / Math.abs(b.x - a.x),
      (halfHeight + 3) / Math.abs(b.y - a.y),
    );
    return between(a, b, t);
  }
  const last = simple.length - 1;
  if (last < 1) return [];
  return [port(simple[0], simple[1]), ...simple.slice(1, -1), port(simple[last], simple[last - 1])];
}

function chooseRoute(
  from: PlacedNode,
  to: PlacedNode,
  nodes: PlacedNode[],
  previous: Route[],
  halfWidth: number,
  halfHeight: number,
  xTracks: number[],
  yTracks: number[],
) {
  const candidates: Point[][] = [
    [from, to],
    [from, { x: from.x, y: to.y }, to],
    [from, { x: to.x, y: from.y }, to],
    ...xTracks.map((x) => [from, { x, y: from.y }, { x, y: to.y }, to]),
    ...yTracks.map((y) => [from, { x: from.x, y }, { x: to.x, y }, to]),
  ];
  const inNode = (p: Point, node: PlacedNode, pad: number) =>
    Math.abs(node.x - p.x) < halfWidth + pad && Math.abs(node.y - p.y) < halfHeight + pad;
  const occupied = previous.flatMap((r) =>
    r.points.slice(1).map((b, i) => [r.points[i], b] as const),
  );
  let best: Route | undefined,
    bestCost = Infinity;
  for (const raw of candidates) {
    const points = trimToNodes(raw, halfWidth, halfHeight);
    if (points.length < 2) continue;
    const sample = samples(points, 6);
    // Prefer a direct leg. Take a side channel when it would run through a node or another wire.
    const length = points.slice(1).reduce((sum, p, i) => sum + distance(points[i], p), 0);
    let cost = length + (points.length - 2) * 21;
    for (const p of sample) {
      if (nodes.some((n) => inNode(p, n, 1))) cost += 240;
      if (occupied.some(([a, b]) => pointOnLine(p, a, b) < 4)) cost += 11;
      if (previous.some((r) => distance(r.badge, p) < 13)) cost += 12;
    }
    let badge = sample[Math.floor(sample.length / 2)],
      badgeCost = Infinity;
    for (const [i, p] of sample.entries()) {
      const center = Math.abs(i - (sample.length - 1) / 2);
      const penalty =
        center +
        nodes.filter((n) => inNode(p, n, 12)).length * 90 +
        previous.filter((r) => distance(p, r.badge) < 24).length * 200 +
        occupied.filter(([a, b]) => pointOnLine(p, a, b) < 10).length * 25;
      if (penalty < badgeCost) {
        badge = p;
        badgeCost = penalty;
      }
    }
    cost += badgeCost * 3;
    if (cost < bestCost) {
      best = { points, badge };
      bestCost = cost;
    }
  }
  return best!;
}

function axis(count: number, extent: number, margin: number) {
  if (count === 1) return [extent / 2];
  return Array.from(
    { length: count },
    (_, i) => margin + (i * (extent - 2 * margin)) / (count - 1),
  );
}
function gutters(centers: number[], extent: number) {
  return [15, ...centers.slice(1).map((n, i) => (n + centers[i]) / 2), extent - 15];
}

function placeWireLabels(
  graph: DesignTopology,
  routes: Route[],
  obstacles: Box[],
  width: number,
  height: number,
) {
  const occupied = [
    ...obstacles,
    ...routes.map(({ badge }) => ({ x: badge.x - 10, y: badge.y - 10, w: 20, h: 20 })),
  ];
  const wires = routes.flatMap((r) => samples(r.points, 8));
  return routes.map((r, i) => {
    const w = graph.edges[i].label.length * 6.4 + 12,
      h = 17,
      { x, y } = r.badge;
    const candidates = [
      [0, -22],
      [0, 22],
      [w / 2 + 16, 0],
      [-w / 2 - 16, 0],
      [-w / 4, -24],
      [w / 4, -24],
      [-w / 4, 24],
      [w / 4, 24],
    ];
    for (const [dx, dy] of candidates) {
      const box = { x: x + dx - w / 2, y: y + dy - h / 2, w, h };
      if (box.x < 3 || box.y < 2 || box.x + w > width - 3 || box.y + h > height - 2) continue;
      if (
        occupied.some(
          (b) =>
            box.x < b.x + b.w + 2 &&
            box.x + w > b.x - 2 &&
            box.y < b.y + b.h + 2 &&
            box.y + h > b.y - 2,
        )
      )
        continue;
      if (wires.some((p) => p.x > box.x && p.x < box.x + w && p.y > box.y && p.y < box.y + h))
        continue;
      occupied.push(box);
      return box;
    }
    return null;
  });
}

export function layoutDiagram(graph: DesignTopology, portrait: boolean) {
  const xs = graph.nodes.map((n) => (portrait ? n.row : n.column));
  const ys = graph.nodes.map((n) => (portrait ? n.column : n.row));
  const cols = Math.max(...xs) - Math.min(...xs) + 1,
    rows = Math.max(...ys) - Math.min(...ys) + 1;
  const width = portrait ? 360 : 760;
  const height = 118 + (rows - 1) * (portrait ? 104 : 112);
  const nodeWidth = portrait ? (cols === 3 ? 91 : 122) : 140;
  const nodeHeight = portrait ? 64 : 62;
  const xCenters = axis(cols, width, nodeWidth / 2 + (portrait ? 12 : 20));
  const yCenters = axis(rows, height, 59);
  const nodes = graph.nodes.map((n, i) => ({
    ...n,
    x: xCenters[xs[i] - Math.min(...xs)],
    y: yCenters[ys[i] - Math.min(...ys)],
  }));
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const routes: Route[] = [];
  for (const edge of graph.edges) {
    routes.push(
      chooseRoute(
        byId.get(edge.from)!,
        byId.get(edge.to)!,
        nodes,
        routes,
        nodeWidth / 2,
        nodeHeight / 2,
        gutters(xCenters, width),
        gutters(yCenters, height),
      ),
    );
  }
  const members = nodes.filter((n) => graph.boundary.nodes.includes(n.id));
  const left = Math.min(...members.map((n) => n.x)) - nodeWidth / 2 - 8;
  const top = Math.min(...members.map((n) => n.y)) - nodeHeight / 2 - 12;
  const right = Math.max(...members.map((n) => n.x)) + nodeWidth / 2 + 8;
  const bottom = Math.max(...members.map((n) => n.y)) + nodeHeight / 2 + 9;
  const boundary = { x: left, y: top, w: right - left, h: bottom - top };
  const obstacles = nodes.map((n) => ({
    x: n.x - nodeWidth / 2 - 2,
    y: n.y - nodeHeight / 2 - 2,
    w: nodeWidth + 4,
    h: nodeHeight + 4,
  }));
  obstacles.push({ x: left + 2, y: top - 10, w: graph.boundary.label.length * 6.2 + 12, h: 13 });
  const labels = portrait ? [] : placeWireLabels(graph, routes, obstacles, width, height);
  return { width, height, nodeWidth, nodeHeight, nodes, routes, boundary, labels };
}
